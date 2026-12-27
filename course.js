// Four groups of four phrases in each unit. Pinyin shows the spoken forms of 一 and 不.
const units = `
Greetings|Say hello|Check in|Be polite|Say goodbye
Add 吗 at the end of a statement to make a yes-or-no question. 你好 is a greeting, while 你好吗 asks how someone is doing.
你好|nǐ hǎo|Hello
早上好|zǎoshang hǎo|Good morning
晚上好|wǎnshang hǎo|Good evening
大家好|dàjiā hǎo|Hello everyone
你好吗|nǐ hǎo ma|How are you?
我很好|wǒ hěn hǎo|I am very well
你呢|nǐ ne|And you?
我也很好|wǒ yě hěn hǎo|I am very well too
谢谢|xièxie|Thank you
不客气|bú kèqi|You are welcome
对不起|duìbuqǐ|Sorry
没关系|méi guānxi|It is okay
再见|zàijiàn|Goodbye
明天见|míngtiān jiàn|See you tomorrow
晚安|wǎn'ān|Good night
一会儿见|yíhuìr jiàn|See you soon

Introduce yourself|Pronouns|Names|Meet people|Friends
Put the name after 叫 to tell someone what you are called. Use 是 to connect a person to a noun, as in 我是学生.
我|wǒ|I
你|nǐ|You
我们|wǒmen|We
你们|nǐmen|You all
名字|míngzi|Name
你叫什么名字|nǐ jiào shénme míngzi|What is your name?
我叫小明|wǒ jiào Xiǎomíng|My name is Xiaoming
我叫小红|wǒ jiào Xiǎohóng|My name is Xiaohong
老师|lǎoshī|Teacher
学生|xuésheng|Student
我是学生|wǒ shì xuésheng|I am a student
你是老师吗|nǐ shì lǎoshī ma|Are you a teacher?
朋友|péngyou|Friend
这是我的朋友|zhè shì wǒ de péngyou|This is my friend
我们是朋友|wǒmen shì péngyou|We are friends
很高兴认识你|hěn gāoxìng rènshi nǐ|Nice to meet you

Numbers|One to four|Five to eight|Tens|Count things
Put a number before 十 to count tens and after it to add ones. 二十 is twenty, but 十二 is twelve. Use 两 before a measure word like 个.
一|yī|One
二|èr|Two
三|sān|Three
四|sì|Four
五|wǔ|Five
六|liù|Six
七|qī|Seven
八|bā|Eight
九|jiǔ|Nine
十|shí|Ten
十二|shí'èr|Twelve
二十|èrshí|Twenty
一个人|yí ge rén|One person
两个人|liǎng ge rén|Two people
三本书|sān běn shū|Three books
有几个|yǒu jǐ ge|How many are there?

At the café|Drinks|Order a drink|Flavors|Pay
Use 要 for an order. Place a measure word between the number and the drink. 一杯茶 means one cup of tea.
水|shuǐ|Water
茶|chá|Tea
咖啡|kāfēi|Coffee
牛奶|niúnǎi|Milk
一杯茶|yì bēi chá|A cup of tea
我要咖啡|wǒ yào kāfēi|I want coffee
你想喝什么|nǐ xiǎng hē shénme|What would you like to drink?
请给我一杯水|qǐng gěi wǒ yì bēi shuǐ|Please give me a glass of water
热的|rè de|Hot
冰的|bīng de|Iced
不要糖|bú yào táng|No sugar
很好喝|hěn hǎohē|Delicious to drink
多少钱|duōshao qián|How much is it?
十块钱|shí kuài qián|Ten yuan
可以刷卡吗|kěyǐ shuākǎ ma|Can I pay by card?
不用找了|bú yòng zhǎo le|Keep the change

My family|Parents|Siblings|Possession|At home
Put 的 between an owner and the thing they own. With close family members, people often leave it out, so 我妈妈 means my mom.
家|jiā|Home
妈妈|māma|Mom
爸爸|bàba|Dad
父母|fùmǔ|Parents
哥哥|gēge|Older brother
姐姐|jiějie|Older sister
弟弟|dìdi|Younger brother
妹妹|mèimei|Younger sister
我的家|wǒ de jiā|My home
你的姐姐|nǐ de jiějie|Your older sister
这是我妈妈|zhè shì wǒ māma|This is my mom
我有一个弟弟|wǒ yǒu yí ge dìdi|I have a younger brother
你家有几口人|nǐ jiā yǒu jǐ kǒu rén|How many people are in your family?
我家有四口人|wǒ jiā yǒu sì kǒu rén|There are four people in my family
爸爸在家|bàba zài jiā|Dad is at home
我爱我的家人|wǒ ài wǒ de jiārén|I love my family

Food and meals|Staples|Fruit|Eating|At the table
Use 吃 for eating and 喝 for drinking. To ask what someone wants, leave 什么 in the same position as the answer.
米饭|mǐfàn|Cooked rice
面条|miàntiáo|Noodles
饺子|jiǎozi|Dumplings
鸡蛋|jīdàn|Egg
苹果|píngguǒ|Apple
香蕉|xiāngjiāo|Banana
西瓜|xīguā|Watermelon
水果|shuǐguǒ|Fruit
我饿了|wǒ è le|I am hungry
你想吃什么|nǐ xiǎng chī shénme|What would you like to eat?
我想吃面条|wǒ xiǎng chī miàntiáo|I want to eat noodles
我不吃肉|wǒ bù chī ròu|I do not eat meat
筷子|kuàizi|Chopsticks
一碗米饭|yì wǎn mǐfàn|A bowl of rice
太好吃了|tài hǎochī le|It is so tasty
我吃饱了|wǒ chī bǎo le|I am full

Time and dates|Days|Weekdays|Tell time|Make plans
A time expression often comes before the verb. To say when you eat, use 我 + time + 吃饭. 半 after 点 means half past.
今天|jīntiān|Today
明天|míngtiān|Tomorrow
昨天|zuótiān|Yesterday
现在|xiànzài|Now
星期一|xīngqīyī|Monday
星期五|xīngqīwǔ|Friday
星期天|xīngqītiān|Sunday
周末|zhōumò|Weekend
几点了|jǐ diǎn le|What time is it?
三点|sān diǎn|Three o'clock
七点半|qī diǎn bàn|Half past seven
下午两点|xiàwǔ liǎng diǎn|Two in the afternoon
今天星期几|jīntiān xīngqī jǐ|What day is it today?
你明天有空吗|nǐ míngtiān yǒu kòng ma|Are you free tomorrow?
我们六点见|wǒmen liù diǎn jiàn|See you at six
我八点上班|wǒ bā diǎn shàngbān|I start work at eight

Around town|Places|Directions|Find a place|Transport
在 marks the location of a person or thing. Ask where something is by replacing the location with 哪里.
学校|xuéxiào|School
商店|shāngdiàn|Shop
医院|yīyuàn|Hospital
车站|chēzhàn|Station
左边|zuǒbian|Left side
右边|yòubian|Right side
前面|qiánmian|In front
后面|hòumian|Behind
洗手间在哪里|xǐshǒujiān zài nǎlǐ|Where is the restroom?
在那边|zài nàbian|Over there
一直走|yìzhí zǒu|Go straight
往左拐|wǎng zuǒ guǎi|Turn left
地铁|dìtiě|Subway
公共汽车|gōnggòng qìchē|Bus
我坐地铁去学校|wǒ zuò dìtiě qù xuéxiào|I take the subway to school
这儿离车站远吗|zhèr lí chēzhàn yuǎn ma|Is it far from here to the station?

Hobbies|Free time|Sports|Preferences|Invitations
Place a verb or noun after 喜欢 to say what you enjoy. Add 不 before 喜欢 to change it to a dislike.
看书|kàn shū|Read a book
听音乐|tīng yīnyuè|Listen to music
看电影|kàn diànyǐng|Watch a movie
唱歌|chàng gē|Sing
游泳|yóuyǒng|Swim
跑步|pǎobù|Run
踢足球|tī zúqiú|Play soccer
打篮球|dǎ lánqiú|Play basketball
我喜欢看书|wǒ xǐhuan kàn shū|I like reading
我不喜欢跑步|wǒ bù xǐhuan pǎobù|I do not like running
你喜欢什么|nǐ xǐhuan shénme|What do you like?
我最喜欢游泳|wǒ zuì xǐhuan yóuyǒng|I like swimming best
一起去吧|yìqǐ qù ba|Let us go together
你想去吗|nǐ xiǎng qù ma|Do you want to go?
好主意|hǎo zhǔyi|Good idea
下次吧|xià cì ba|Maybe next time

Shopping|Colors|Clothes|Choose an item|Prices
Use 这 for an object near you and 那 for one farther away. Insert a measure word such as 件 for a piece of clothing.
红色|hóngsè|Red
蓝色|lánsè|Blue
白色|báisè|White
黑色|hēisè|Black
衣服|yīfu|Clothes
衬衫|chènshān|Shirt
裤子|kùzi|Pants
鞋子|xiézi|Shoes
这件衬衫|zhè jiàn chènshān|This shirt
那双鞋|nà shuāng xié|That pair of shoes
可以试试吗|kěyǐ shìshi ma|Can I try it on?
太大了|tài dà le|It is too big
一百块|yì bǎi kuài|One hundred yuan
太贵了|tài guì le|It is too expensive
便宜一点儿吧|piányi yìdiǎnr ba|A little cheaper please
我买这个|wǒ mǎi zhège|I will buy this one

Weather|Seasons|Outside|Forecast|Get ready
Use 很 before an adjective to describe something. 天气很好 is a complete sentence without 是. A final 了 can point to a change.
春天|chūntiān|Spring
夏天|xiàtiān|Summer
秋天|qiūtiān|Autumn
冬天|dōngtiān|Winter
晴天|qíngtiān|Sunny day
阴天|yīntiān|Cloudy day
下雨|xià yǔ|Rain
下雪|xià xuě|Snow
今天天气怎么样|jīntiān tiānqì zěnmeyàng|How is the weather today?
今天很冷|jīntiān hěn lěng|It is cold today
明天会下雨|míngtiān huì xià yǔ|It will rain tomorrow
天气很好|tiānqì hěn hǎo|The weather is nice
刮风了|guā fēng le|It has become windy
带把伞吧|dài bǎ sǎn ba|Take an umbrella
穿上外套|chuān shang wàitào|Put on a coat
我们回家吧|wǒmen huí jiā ba|Let us go home

Study and work|Languages|Learning|At work|Ask for help
会 can express a skill you have learned. 我会说中文 means that you know how to speak Chinese.
中文|Zhōngwén|Chinese
英语|Yīngyǔ|English
汉字|Hànzì|Chinese characters
拼音|pīnyīn|Pinyin
学习|xuéxí|Study
写字|xiě zì|Write characters
我会说中文|wǒ huì shuō Zhōngwén|I can speak Chinese
我在学英语|wǒ zài xué Yīngyǔ|I am studying English
工作|gōngzuò|Work
公司|gōngsī|Company
电脑|diànnǎo|Computer
我在开会|wǒ zài kāi huì|I am in a meeting
我听不懂|wǒ tīng bu dǒng|I do not understand what I hear
请再说一遍|qǐng zài shuō yí biàn|Please say it again
请说慢一点|qǐng shuō màn yìdiǎn|Please speak a little slower
这是什么意思|zhè shì shénme yìsi|What does this mean?

Travel|Go abroad|Tickets|At the hotel|Sightseeing
想 before a verb expresses a wish. Use 想去 with a place to say where you would like to go.
中国|Zhōngguó|China
北京|Běijīng|Beijing
上海|Shànghǎi|Shanghai
我想去北京|wǒ xiǎng qù Běijīng|I want to go to Beijing
飞机|fēijī|Airplane
火车|huǒchē|Train
护照|hùzhào|Passport
我要买一张票|wǒ yào mǎi yì zhāng piào|I want to buy a ticket
酒店|jiǔdiàn|Hotel
房间|fángjiān|Room
我有预订|wǒ yǒu yùdìng|I have a reservation
住两个晚上|zhù liǎng ge wǎnshang|Stay for two nights
长城|Chángchéng|Great Wall
博物馆|bówùguǎn|Museum
这里真漂亮|zhèlǐ zhēn piàoliang|It is beautiful here
请帮我拍照|qǐng bāng wǒ pāizhào|Please take my picture

How you feel|Feelings|Body|Health|Take care
A body part followed by 疼 tells someone what hurts. You can put 我 directly before the body part.
高兴|gāoxìng|Happy
难过|nánguò|Sad
紧张|jǐnzhāng|Nervous
累|lèi|Tired
头|tóu|Head
手|shǒu|Hand
眼睛|yǎnjing|Eyes
肚子|dùzi|Belly
你怎么了|nǐ zěnme le|What is wrong?
我头疼|wǒ tóu téng|My head hurts
我有点累|wǒ yǒudiǎn lèi|I am a little tired
我不舒服|wǒ bù shūfu|I do not feel well
休息一下|xiūxi yíxià|Rest for a bit
多喝水|duō hē shuǐ|Drink more water
别担心|bié dānxīn|Do not worry
我好多了|wǒ hǎo duō le|I feel much better

Daily routines|Morning|During the day|Evening|Frequency
Put an adverb like 常常 or 总是 before the action. 每天 means every day and usually appears before the verb as well.
起床|qǐchuáng|Get up
刷牙|shuā yá|Brush teeth
洗脸|xǐ liǎn|Wash your face
吃早饭|chī zǎofàn|Have breakfast
上课|shàngkè|Attend class
吃午饭|chī wǔfàn|Have lunch
下班|xiàbān|Finish work
回家|huí jiā|Go home
做饭|zuò fàn|Cook
洗澡|xǐzǎo|Take a shower
睡觉|shuìjiào|Sleep
我想睡觉了|wǒ xiǎng shuìjiào le|I want to sleep now
每天|měitiān|Every day
有时候|yǒu shíhou|Sometimes
我常常做饭|wǒ chángcháng zuò fàn|I often cook
我总是早起|wǒ zǒngshì zǎoqǐ|I always get up early

Celebrations|Festivals|Give a gift|Celebrate|Good wishes
Use 祝 before a person and a wish. For example, 祝你生日快乐 is a way to wish someone a happy birthday.
生日|shēngrì|Birthday
春节|Chūnjié|Spring Festival
中秋节|Zhōngqiūjié|Mid Autumn Festival
新年|xīnnián|New Year
礼物|lǐwù|Gift
红包|hóngbāo|Red envelope
这是给你的|zhè shì gěi nǐ de|This is for you
我很喜欢|wǒ hěn xǐhuan|I like it a lot
蛋糕|dàngāo|Cake
月饼|yuèbǐng|Mooncake
一起吃饭吧|yìqǐ chī fàn ba|Let us eat together
欢迎你来|huānyíng nǐ lái|Welcome
祝你生日快乐|zhù nǐ shēngrì kuàilè|Happy birthday to you
新年快乐|xīnnián kuàilè|Happy New Year
恭喜你|gōngxǐ nǐ|Congratulations
祝你好运|zhù nǐ hǎo yùn|Good luck to you
`.trim().split(/\n\s*\n/).map((block, u) => {
  const [header, tip, ...lines] = block.split('\n')
  const [title, ...topics] = header.split('|')
  return { title, topics, tip, words: lines.map((line,i) => {
    const [zh,py,en] = line.split('|')
    return {zh,py,en,u,id:u*16+i}
  })}
})
const words = units.flatMap(u => u.words)
const tones = [
 ['妈','mā','Mother'],['麻','má','Hemp'],['马','mǎ','Horse'],['骂','mà','Scold'],
 ['书','shū','Book'],['熟','shú','Ripe'],['鼠','shǔ','Mouse'],['树','shù','Tree'],
 ['包','bāo','Bag'],['薄','báo','Thin'],['宝','bǎo','Treasure'],['抱','bào','Hug']
].map(([zh,py,en],i)=>({zh,py,en,u:0,id:256+i}))
const allWords = [...words,...tones]
