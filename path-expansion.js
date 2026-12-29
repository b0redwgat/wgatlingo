// New Mandarin vocabulary starts after the original twelve tone samples.
// Never reuse an ID as it is also a recording, quiz and saved-progress key.
const japanese=()=>activeCourse.code==='ja'
const isTone=w=>!!w?.tone
for(const sample of tones)sample.tone=true
function extendPath(code,first,raw){
 const course=courses.get(code)
 raw.trim().split(/\n\s*\n/).forEach((block,index)=>{
  const u=first+index
  const [header,tip,...lines]=block.split('\n')
  const [title,...topics]=header.split('|')
  const base=course.allWords.length
  const group=[]
  for(let i=0;i<4;i++){
   const [goal,noteA,exampleA,promptA,noteB,exampleB,promptB]=lines[2*i+1].split('|')
   const scenes=[{goal,note:noteA,example:exampleA,prompt:promptA},{goal,note:noteB,example:exampleB,prompt:promptB}]
   lines[2*i].split('|').forEach((entry,n)=>{
    const [zh,py,en]=entry.split('~')
    const id=base+group.length
    group.push({zh,py,en,u,id,scene:scenes[Math.floor(n/2)]})
   })
  }
  course.units.push({title,tip,topics,words:group})
  course.words.push(...group)
  if(course.words!==course.allWords)course.allWords.push(...group)
  teachPatterns(code,lines[8],true,base)
 })
}
