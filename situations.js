// Each pair has one job. Prompts mix everyday decisions and short replies.
// A learner sees both forms and a cue before choosing a response on their own.
const starterScenes=`
Greet someone|Use a general greeting at any time. For an early start, greet someone by the time of day.|It’s 8 a.m. Greet your classmate with a morning greeting.|One greeting starts an evening together. The other ends the visit.|You’re leaving a party. Say goodbye to the host.
Ask and thank|Use the first expression when you ask for a favor. Use the second after someone helps.|Someone holds the door for you. Thank them.|Reply to thanks with the first expression. The other one is an apology.|You bump into someone on the train. Apologize.
Give a short answer|A single word can accept or turn down an invitation.|A friend asks if you want more tea. You’ve had enough. Say no.|The first answer leaves the decision open. The second gives a confident yes.|Your friend asks if you can help. Say yes without hesitation.
Check in with a friend|Learn this as a conversation. One speaker asks how things are going. The other answers.|A friend asks how you’re doing. Tell them you’re fine.|Use the first when you expect another meeting tomorrow. Save the second for bedtime.|Your roommate is going to sleep. Wish them a good night.
Pick a drink|These are drink names. Try saying the one you want as you point to the menu.|You want a hot drink made from leaves. Which one do you point to?|Imagine ordering the dark drink first, then asking for the white drink to add to it.|Your coffee is too strong. Ask for milk.
Choose a side|Think of a slice and a bowl. Associate each word with the food you can picture.|You want the grain served in a bowl with your curry.|One goes in a bowl. The other can be sliced or grated.|Ask for something to grate over your pasta.
Buy fruit|Picture a round fruit and a long curved one. Say each name without looking at its English meaning.|At the fruit stand, ask for the long yellow fruit you peel.|Both are citrus fruits. The first is usually sweet and the second is sour.|You need a sour yellow fruit for your tea.
Order at a café|Both tell someone what you need. Choose the first for food and the second for a drink.|You’ve been out in the sun. Tell someone you need a drink.|Use the first to finish the meal and pay. Use the second to compliment the food.|Your host asks how the food tastes. Praise it.

Count to four|Count two objects. Say one number as you point to each object.|You and a friend need seats. How many tickets do you need?|Keep counting from two. Say the last number again on its own.|You have three tickets and need one more. How many in total?
Count to eight|Count the fingers on one hand. Now add one finger from your other hand.|There are five people at the table. One more joins. How many now?|Count the days in a week, then go one number higher.|A box has two rows of four oranges. How many oranges?
Read a price|The first is one short of ten. The second is a full set of ten.|You have nine coins and find one more. Say the new total.|Think of two tens, then ten tens. Try saying the larger number first.|A price tag shows 100. Read the number.
Discuss a price|Ask the price first. Use the second expression if the price seems high.|A jacket costs twice what you expected. Say it’s expensive.|The first comments on the price. The second commits to buying the item.|The price works for you. Tell the seller you’ll buy it.

Talk about relatives|Picture a family photo and point to each parent as you name them.|You’re pointing to your dad in a photo. Name the relationship.|These words describe siblings. Some languages also distinguish older and younger siblings.|Someone asks who the girl beside you is. She’s your sister.
Introduce people|One word tells how you know someone. The other describes a young person.|A museum asks if a ticket is for a child or an adult. You need the child ticket.|The first describes the whole group. The second can name its youngest member.|You’re pointing to a newborn in a photo.
Introduce yourself|Practice both sides. First ask a name, then answer as Alex.|You’re playing Alex. Someone asks your name. Introduce yourself.|Use the first just after introductions. Use the other to ask about someone’s home country or town.|You’ve exchanged names. Ask where your new classmate is from.
Show you care|The first expresses love. The second tells someone you feel their absence.|A friend moved away. Tell them you miss them.|One celebrates a special day. The other encourages someone before a challenge.|A friend is about to take an exam. Wish them luck.

Choose a day|Imagine a calendar. Start on the current date and move one square forward.|A friend asks when you arrive. You’ll be there the day after today.|The first points back one day. The second means this very moment.|Somebody asks when to start. Tell them to start immediately.
Name the time of day|Think of the time before lunch and the time after lunch.|Your lesson starts at 3 p.m. Which part of the day is that?|Picture dinner time, then picture the dark hours when most people are asleep.|You’re talking about the middle of the night.
Plan your week|Use Monday as day one. Move one day forward for the second word.|You meet the day after Monday. Which day is that?|Keep moving forward, one day at a time. Say the day just before Friday twice.|You need a ticket for the day before Friday.
Make weekend plans|Link Friday to the end of the workweek and Saturday to the day after it.|Your game is the day after Friday. Name the day.|The first is one day. The second often refers to Saturday and Sunday together.|You’re free all Saturday and Sunday. Name that stretch of time.

Pick a way to travel|One travels on rails and the other on roads. Imagine pointing to each on a map.|You want public transport that stops at a roadside bus stop.|One takes you door to door on the road. The other takes you through the air.|Your ticket includes a flight. What will you board?
Find your destination|Match the first place with catching a train and the second with catching a flight.|Your plane leaves soon. Tell the driver where to go.|One place offers a bed. The other serves a meal.|You’ve booked a table for dinner. Name the place.
Give directions|Point to your left and right as you practice. Try again without looking.|The museum is on the opposite side from the left. Which way do you point?|One keeps someone moving forward. The other points to your present location.|The taxi has reached your stop. Tell the driver the place is right here.
Ask for help|Use the first question to find a restroom. The second is a general request for assistance.|You’re lost and need someone to help. Ask for assistance.|Say when you don’t understand. Then ask the speaker to change their pace.|Someone is talking too fast. Ask them to slow down.
`.trim().split(/\n+/).map(row=>row.split('|'))

// Mandarin uses its own path. The grammar notes in teaching.js accompany each pair.
const mandarinScenes=`
Greet someone|It’s 8 a.m. Use a morning greeting for your classmate.|You’re speaking to the whole class. Greet everyone together.
Check in with a friend|Someone asks how you are. Tell them you’re very well.|Your friend feels great. Tell them you’re doing very well too.
Respond politely|Someone thanked you for helping. Reply to their thanks.|Someone apologized for bumping into you. Tell them it’s okay.
End a conversation|Class ends now and you’ll meet again tomorrow. What do you say?|You’ll be back after a short break. Say you’ll see them soon.
Point to people|You’re talking to one person. Which word addresses them?|You’re talking to three classmates. Address them as a group.
Introduce yourself|You’ve just met someone. Ask what they’re called.|Pretend you’re Xiaohong. Tell your new classmate your name.
Talk about school|You’re the one taking the class. Which role is yours?|You think the person in front of you teaches here. Ask if they do.
Introduce a friend|A friend joins you at lunch. Introduce them to the others.|You’ve just learned someone’s name. Say you’re pleased to meet them.

Count to four|You need one ticket for you and one for a friend. How many?|There are three cups. You add one. How many now?
Count to eight|Count five fingers and one more. What number do you reach?|You have two groups of four people. Give the total.
Count by tens|Nine students are here. One more comes in. Say the total.|The price is two tens. Read the number.
Count people and objects|You and a friend are waiting for a table. State your party size.|You see a pile of books. Ask how many there are.
Choose a drink|You want the hot drink made from leaves. Name it.|You want something white to put in your coffee.
Order a drink|You want coffee today. Tell the server directly.|You’d like water. Politely ask for a glass.
Customize an order|It’s a hot day. Ask for the iced option.|The tea tastes great. Compliment the drink.
Pay for an order|You’re the seller. The price is 10 yuan. Answer the customer.|You paid a little extra. Tell the seller to keep the change.

Talk about home|Introduce the woman who raised you as your mother.|You’re referring to your mother and father together.
Name a sibling|The girl in the photo is your sister and she’s older than you.|Your sister is younger than you. Which word fits?
Describe your family|You’re speaking to a friend about their older sister.|Tell your classmate you have a little brother.
Talk about your household|There are four people in your household. Answer a question about family size.|Tell a friend how much you love your family.
Order a meal|Choose long strands served in broth instead of rice.|You’d like an egg with breakfast. Name it.
Buy fruit|Ask for the curved yellow fruit.|Ask for the general category that includes apples and bananas.
Talk about food|You’re ordering together. Ask your friend what they want to eat.|Tell the server you don’t eat meat.
At the table|Ask for rice by the bowl.|You’ve eaten enough. Let your host know.

Choose a date|The meeting is the day after today. When is it?|A friend asks when to start. Tell them to start immediately.
Set a weekday|Choose the weekday just before Saturday.|You’re free Saturday and Sunday. Refer to the whole weekend.
Tell the time|It’s 3 o’clock. Answer someone asking the time.|The bus leaves at 2 p.m. Tell a friend the time.
Make plans|Check if your friend is free tomorrow.|Tell someone your shift starts at eight.
Name a destination|You need to buy something. Where should you go?|You’re catching a train. Name the place you need.
Describe a location|You need the opposite of the left side.|Your backpack is at your back. Where is it?
Find your way|Point out a place some distance away. Say it’s over there.|Someone needs to turn left at this corner. Give that direction.
Take public transport|Choose the road vehicle that picks up many passengers.|Ask whether the station is far from here.

Talk about hobbies|You’ve put on your headphones. Name the activity.|You’re at karaoke. What do you do there?
Choose a sport|You’re jogging around the park. Name the activity.|You’re on a court with a hoop. Name the sport.
Share preferences|You’d rather walk. Say you don’t like running.|Of all sports, swimming is your favorite. Say so.
Invite a friend|You’re planning a trip. Ask your friend if they want to go.|You can’t make it today. Suggest another time.
Choose a color|You want a shirt the color of a clear sky.|Choose the darkest color.
Shop for clothes|Name the garment you wear on your upper body with buttons down the front.|Ask for the things you wear on your feet.
Point out an item|Point to the shoes across the shop.|The shirt is much too loose. Explain the problem.
Discuss a price|The price is higher than you can pay. Say so.|You’ve made up your mind. Tell the seller you’ll buy this one.

Name a season|Choose the hot season after spring.|Name the cold season at the end of the year.
Describe the sky|Clouds cover the whole sky. What kind of day is it?|White flakes are falling outdoors. Describe the weather.
Talk about the forecast|Everyone needs a coat today. Say it’s cold.|It’s a lovely day outside. Describe the weather.
Get ready to go out|Rain is coming. Suggest taking an umbrella.|It’s getting late. Suggest going home together.
Talk about languages|Name the language you’re reading these instructions in.|Name the system of letters and tone marks used to show Mandarin sounds.
Describe a skill|You’re practicing writing characters. Name the activity.|Tell someone you’re studying English.
Talk about work|Name the organization you work for.|You can’t take a call. Explain you’re in a meeting.
Ask for clarification|You missed what someone said. Ask them to repeat it.|You see an unfamiliar word. Ask what it means.

Plan a trip|Name the capital of China.|Tell a friend you’d like to visit Beijing.
Buy a ticket|Choose the vehicle that runs on rails.|At the ticket window, say you want to buy one ticket.
Check in|You’ve arrived at the hotel. Name the space where you’ll sleep.|Tell reception you’ll be staying for two nights.
Go sightseeing|You want to see a collection of historical objects. Name the place.|You’d like to be in a picture. Ask someone to take it.
Describe a feeling|You’ve just heard bad news. Name the opposite of happy.|You barely slept. Name the feeling that makes you want to rest.
Name a body part|Name the part of your body you use to hold a pen.|Point to your stomach. What do you call it?
Explain a problem|You have a headache. Explain what hurts.|You feel unwell. Give a general answer about how you feel.
Help a friend|Encourage a thirsty friend to drink more water.|A friend asks about your recovery. Tell them you feel much better.

Start the day|You’ve picked up a toothbrush. Name the activity.|It’s time for the first meal of the day. What do you do?
Describe a weekday|Name the meal you eat around noon.|You’re leaving the office for your house. Where are you going?
Make evening plans|You’re getting ready for bed and want to wash. Name the activity.|You can barely keep your eyes open. Say you want to sleep now.
Describe a habit|You do something occasionally. Which word fits?|Tell a friend you always get up early.
Celebrate a festival|Name the festival that marks the start of the lunar year.|You’re talking about the new year in general. Name it.
Give a gift|Name the red packet often used for a gift of money.|You’ve opened a present you love. How do you respond?
Celebrate together|Choose the pastry associated with the Mid-Autumn Festival.|A guest arrives. Welcome them.
Offer good wishes|It’s the start of a new year. Greet your neighbor.|A friend has an exam tomorrow. Wish them luck.
`.trim().split(/\n+/).map(row=>row.split('|'))

function sceneFor(w){
 if(w.scene)return w.scene
 const group=Math.floor(w.id/4),late=w.id%4>1
 const data=(chinese()?mandarinScenes:starterScenes)[group]
 if(!data)return null
 const note=chinese()?lessonNotes[w.u][group%4]:data[late?3:1]
 const prompt=data[chinese()?(late?2:1):(late?4:2)]
 return {goal:data[0],note,prompt}
}

// Model one use of the first expression. The learner answers a different cue
// with the second expression, so watching the example alone isn't the answer.
const starterExamples=`
You wave to a friend at lunch.|It’s 7 p.m. You arrive for dinner.
You ask for help and want to be polite.|Someone thanks you for the favor.
Someone offers you a seat. You accept.|Will you come on Friday? You’re still deciding.
You want to know how a friend is doing.|You’re meeting again the next day.
You’re filling a bottle before your run.|You order a shot of espresso.
You ask for something to make a sandwich.|It’s cold outside. You order a bowl of hot soup.
At the market you point to a crisp red apple.|You pick out a sweet citrus fruit to squeeze for juice.
You haven’t eaten all day.|You’ve finished dinner and are ready to pay.
You need a single ticket.|You order enough for yourself and two friends.
You count the fingers on one hand.|You count the days of a week.
You count three rows of three seats.|You add ten and ten.
You want to know the price before you buy.|The jacket costs much less than you expected.
You point to your mom in a family photo.|You’re introducing your brother.
You’re introducing someone you hang out with.|You’re describing everyone who lives with you at home as a group.
Someone new joins your table. You ask their name.|You’ve just exchanged names and smile at each other.
You tell someone close how you feel.|Your friend is blowing out the candles on a cake.
You mean the day you’re speaking on.|You’re talking about the day before today.
Your class starts at 9 a.m.|You meet just after sunset.
You’re talking about the day before Tuesday.|You’re discussing the day between Tuesday and Thursday.
You’re meeting the day before Saturday.|It’s the day after Saturday.
You buy a ticket for a journey by rail.|You hail a car with a meter.
You ask where you can catch a train.|You have a room booked here for the night.
You tell the driver to turn left.|Keep walking without turning.
You need to find a restroom.|You can hear the words but can’t follow the meaning.
`.trim().split(/[|\n]/)
const mandarinExamples=`
You see a friend on the street and say hi.|It’s 7 p.m. You arrive for dinner.
You ask how a friend is doing.|You’ve answered the question. Ask it back.
Someone holds the door open for you.|You step on someone’s foot.
You wave as you leave a shop.|Your roommate is heading to bed.
You point to yourself.|You’re talking about yourself and your friend together.
You see a form asking for a name.|Introduce yourself as Xiaoming.
You’re referring to the person teaching the class.|Tell the teacher you’re a student.
You see a friend from school.|Tell someone the two of you are friends.
You want a single ticket.|You count yourself and two friends.
Count the fingers on one hand.|Count the days in a week.
Count three rows of three seats.|Add two more to ten.
You’re eating alone. Ask for a table for one.|You’re carrying a stack of three books.
You’d like plain water.|You’re ordering an espresso.
You order a cup of hot tea.|You offer a guest something to drink.
You want your drink hot.|You prefer your drink unsweetened.
You’re looking at a price tag you can’t read.|You have a bank card instead of cash.
You’re going back to the place where you live.|You introduce your dad.
You point to an older brother.|You point to a younger brother.
You’re pointing to your own house.|Your mother comes in. Introduce her.
You ask a friend about their family size.|Someone asks where your dad is. He’s home.
You ask for rice with your meal.|You choose dumplings for lunch.
You’re buying a crisp red apple.|You slice a big green melon with red flesh.
You haven’t had breakfast yet.|You decide on noodles for lunch.
You need two sticks to eat your noodles.|You really like the taste of your meal.
You want to meet on this very day.|You’re talking about the day before today.
You have a class the day before Tuesday.|You have a class the day after Saturday.
You can’t see a clock and need the time.|The train leaves at 7:30.
You’ve forgotten which day of the week it is.|You agree to meet at six.
You’re showing a friend where you study.|You’re looking for a place with doctors and nurses.
You’re pointing to the left side of the map.|Someone is standing directly ahead of you.
You need to find a restroom.|Tell a tourist to keep going without turning.
You’re traveling on an underground railway.|Explain that you take the subway to school.
You open a novel.|You’re at the cinema.
You’re doing laps in a pool.|You kick a ball toward the goal.
You enjoy reading books.|You ask what your friend likes.
You suggest going together.|You like your friend’s suggestion.
Pick the color of a ripe tomato.|Pick the color of fresh snow.
You’re looking for the clothing section.|You need a pair of trousers.
You point to the shirt beside you.|Ask if you can try the shirt on.
You read a price of 100 yuan.|You want the seller to lower the price a little.
Flowers start blooming after winter.|Leaves turn orange after summer.
There isn’t a cloud in the sky.|You see drops of water falling outside.
You call a friend and ask about today’s weather.|You think it will rain tomorrow.
A breeze has just picked up.|It’s cold. Tell your friend to put on a coat.
You name the language you’re learning here.|You point to the written characters in a book.
You open a textbook to study.|Tell someone you know how to speak Mandarin.
Someone asks what you do at the office.|You point to the machine on your desk.
You can hear someone but can’t follow what they mean.|You want the speaker to slow down.
You name the country where Beijing is located.|You’re visiting the city on the Huangpu River.
You’re boarding a flight.|Border control asks for your travel document.
You’re looking for the place you booked for the night.|Tell the front desk you booked ahead.
You point to the famous long wall north of Beijing.|You’re looking at a beautiful view.
A friend has just brought you wonderful news.|You feel anxious before an exam.
You point to the top of your body.|You point to the parts you use to see.
A friend looks unwell. Ask what’s wrong.|You feel a little tired.
You suggest taking a short break.|Reassure a friend who’s worried.
Your alarm rings. You get out of bed.|You splash water on your face.
You’re going to a lesson.|Your shift is over.
You’re preparing a meal.|You’re going to sleep.
You do this seven days a week.|You often prepare your own meals.
You’re celebrating the day you were born.|You’re celebrating the festival of mooncakes.
You bring a present.|Hand a present to someone.
You’re cutting a birthday cake.|Invite your guests to eat together.
A friend blows out the candles.|A friend just passed an exam.
`.trim().split(/[|\n]/)
