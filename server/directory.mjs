// Exact-name lookup only. The public profile is a small allowlist, separate from backups.
import {DurableObject} from 'cloudflare:workers'
const origin='https://b0redwgat.github.io'
const headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'Content-Type, Authorization',
 'Access-Control-Allow-Methods':'GET, PUT, DELETE, OPTIONS','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}
const reply=(body,status=200)=>Response.json(body,{status,headers})
const fail=(error,status)=>reply({error},status)
const validName=value=>typeof value==='string'&&/^[a-z][a-z0-9_]{2,19}$/.test(value)
function profile(data){
 if(!data||!/^(\d{1,10}-){2}\d{1,10}$/.test(data.id)||typeof data.id!=='string'||typeof data.name!=='string'||
   !data.name.trim()||data.name.length>24||/[\p{Cc}\u202A-\u202E\u2066-\u2069]/u.test(data.name))return null
 const clean={name:data.name.trim(),id:data.id,fit:{}}
 for(const key of ['total','weekly','date','buddy','streak','lessons','legendary','perfect','written','speak','listen']){
  const n=data[key]
  if(!Number.isSafeInteger(n)||n<0||n>1e9)return null
  clean[key]=n
 }
 if(clean.weekly>clean.total||clean.buddy>29||clean.date>Math.floor(Date.now()/86400000)+2)return null
 for(const k of ['suit','outfit','look','bg','specs']){
  const n=data.fit?.[k]
  if(!Number.isInteger(n)||n<0||n>128)return null
  clean.fit[k]=n
 }
 return clean
}
async function digest(value){
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value))
 return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')
}
export class Directory extends DurableObject{
 constructor(ctx,env){
  super(ctx,env)
  this.sql=ctx.storage.sql
  this.sql.exec('CREATE TABLE IF NOT EXISTS people (handle TEXT PRIMARY KEY, player TEXT UNIQUE NOT NULL, owner TEXT UNIQUE NOT NULL, profile TEXT NOT NULL)')
  this.sql.exec('CREATE TABLE IF NOT EXISTS limits (client TEXT PRIMARY KEY, period INTEGER NOT NULL, hits INTEGER NOT NULL)')
 }
 async fetch(req){
  const handle=new URL(req.url).pathname.slice(4).toLowerCase()
  if(!validName(handle))return fail('Use 3–20 letters, numbers or underscores. Start with a letter.',400)
  if(req.method==='GET'){
   const found=this.sql.exec('SELECT profile FROM people WHERE handle=?',handle).toArray()[0]
   return found?reply({handle,profile:JSON.parse(found.profile)}):fail('No player has that username.',404)
  }
  const token=req.headers.get('Authorization')||''
  if(!/^Bearer [a-f0-9]{64}$/.test(token))return fail('Profile key required.',401)
  const owner=await digest(token)
  if(req.method==='DELETE'){
   const result=this.sql.exec('DELETE FROM people WHERE owner=? AND handle=?',owner,handle)
   return result.rowsWritten?reply({ok:true}):fail('This device does not own that username.',403)
  }
  if(req.method!=='PUT')return fail('Unsupported action.',405)
  const raw=await req.text()
  if(raw.length>4096)return fail('Profile too large.',413)
  let data
  try{data=profile(JSON.parse(raw))}catch{}
  if(!data)return fail('Check your display name and profile.',400)
  const client=await digest((req.headers.get('CF-Connecting-IP')||'local')+Math.floor(Date.now()/86400000))
  // No asynchronous steps between the uniqueness checks and this single atomic write.
  const current=this.sql.exec('SELECT handle,owner FROM people WHERE player=?',data.id).toArray()[0]
  if(current&&current.owner!==owner)return fail('Restore the backup for this profile to change its username.',403)
  if(current?.handle!==handle&&new URL(req.url).search!=='?claim=1')return fail('Confirm your username in Profile to publish updates.',409)
  const occupied=this.sql.exec('SELECT player FROM people WHERE handle=?',handle).toArray()[0]
  if(occupied&&occupied.player!==data.id)return fail('That username is taken. Try another.',409)
  if(!current||current.handle!==handle){
   const period=Math.floor(Date.now()/3600000)
   this.sql.exec('DELETE FROM limits WHERE period<?',period)
   const hits=this.sql.exec('SELECT hits FROM limits WHERE client=?',client).toArray()[0]?.hits||0
   if(hits>=15)return fail('Too many new names. Try again in an hour.',429)
   this.sql.exec('INSERT OR REPLACE INTO limits VALUES(?,?,?)',client,period,hits+1)
  }
  const prior=this.sql.exec('SELECT player FROM people WHERE owner=?',owner).toArray()[0]
  if(prior&&prior.player!==data.id)return fail('This key belongs to a different player.',403)
  this.sql.exec('INSERT INTO people VALUES(?,?,?,?) ON CONFLICT(player) DO UPDATE SET handle=excluded.handle,profile=excluded.profile',handle,data.id,owner,JSON.stringify(data))
  return reply({handle,profile:data},current?200:201)
 }
}
export default {
 async fetch(req,env){
  if(req.headers.get('Origin')&&req.headers.get('Origin')!==origin)return fail('Origin unavailable.',403)
  if(req.method==='OPTIONS')return new Response(null,{status:204,headers})
  if(new URL(req.url).pathname==='/health')return reply({service:'wgatlingo',version:1})
  if(!new URL(req.url).pathname.startsWith('/v1/'))return fail('Not found.',404)
  if(Number(req.headers.get('Content-Length'))>4096)return fail('Profile too large.',413)
  return env.NAMES.getByName('directory').fetch(req)
 }
}
