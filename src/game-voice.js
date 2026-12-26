/* IRON LINE v0.18.3 — faction dialogue and weather. Classic script; shares the ordered game runtime scope. */
"use strict";
/* ---------- faction chatter: subtitle-first voice layer ---------- */
const VOICE_LINES={
 ua:{
  idle:[
   ["I wish there was no war.","Якби ж не було війни…","如果沒有戰爭就好了。","family"],
   ["I wonder if the kids are asleep.","Цікаво, чи діти вже сплять.","不知道孩子們睡了沒有。","family"],
   ["My wife said she'd keep the light on.","Дружина сказала, що залишить світло.","老婆說她會留一盞燈。","family"],
   ["I haven't called my mother in days.","Я кілька днів не дзвонив матері.","我已經好幾天沒打給媽媽了。","family"],
   ["When this is over, we're going to the sea.","Коли все закінчиться, поїдемо до моря.","等一切結束，我要帶家人去海邊。","hope"],
   ["I used to complain about my boring job.","Раніше я скаржився на нудну роботу.","以前我還嫌自己的工作沉悶。","reflection"],
   ["This coffee tastes like burnt rubber.","Ця кава на смак як палена гума.","這咖啡喝起來像燒焦的橡膠。","banter"],
   ["You still owe me that beer.","Ти ще винен мені пиво.","你仲欠我一杯啤酒。","banter"]
  ],
  contact:[["Contact! Front!","Контакт! Попереду!","接敵！正前方！"],["Enemy infantry ahead!","Ворожа піхота попереду!","前方發現敵軍步兵！"],["Taking fire! Get down!","Під обстрілом! Лягай!","受到攻擊！趴下！"]],
  stress:[["Fuck! Keep your heads down!","Бляха! Не висовуйтесь!","幹！不要探頭！"],["We're pinned here!","Нас притиснули!","我們被火力壓住了！"],["Where is our support?","Де наша підтримка?","我們的支援在哪裡？"]],
  wounded:[["Medic! I'm hit!","Медик! Мене поранено!","醫護兵！我中槍了！"],["Help me! I can't move!","Допоможіть! Я не можу рухатись!","救我！我動不了！"]],
  assault:[["Forward! For Ukraine!","Вперед! За Україну!","前進！為了烏克蘭！"],["Move! Move!","Рушай! Рушай!","前進！前進！"],["For home! Keep moving!","За дім! Вперед!","為了家園！繼續前進！"],["One more push!","Ще трохи!","再堅持一下！"],["No one gets left behind!","Нікого не залишимо!","任何人都不能被留下！"],["Let's get everyone home!","Повернімо всіх додому!","讓大家都平安回家！"]]
 },
 ru:{
  idle:[
   ["I just want to go home.","Я просто хочу домой.","我只想回家。","family"],
   ["My boy should be starting school soon.","Мой сын скоро пойдёт в школу.","我兒子快要上學了。","family"],
   ["I promised my mother I'd come back.","Я обещал матери вернуться.","我答應過媽媽會回去。","family"],
   ["I miss my wife. That's all.","Я скучаю по жене. Вот и всё.","我想我老婆了，就這樣。","family"],
   ["They said three days. Remember?","Говорили, три дня. Помнишь?","他們當初說三天，記得嗎？","cynic"],
   ["One more washing machine and I'm rich.","Ещё одна стиральная машина — и я богат.","再搶一部洗衣機，我就發達了。","looter"],
   ["Forget medals. I want a refrigerator.","К чёрту медали. Мне нужен холодильник.","勳章見鬼去吧，我想要一部雪櫃。","looter"],
   ["This tea tastes like mud.","Чай на вкус как грязь.","這茶喝起來像泥水。","banter"],
   ["Shoigu promised we'd be home by now.","Шойгу обещал, что мы уже будем дома.","紹伊古說我們現在應該已經到家了。","cynic"]
  ],
  contact:[["Contact! Front!","Контакт! Впереди!","接敵！正前方！"],["Enemy infantry!","Вражеская пехота!","敵軍步兵！"],["We're taking fire!","По нам ведут огонь!","我們正在挨打！"]],
  stress:[["Cyka blyat! Take cover!","Сука блядь! В укрытие!","Cyka blyat！找掩護！"],["Where the hell is our ammunition?","Где, чёрт возьми, боеприпасы?","彈藥到底在哪裡？"],["They left us here!","Нас здесь бросили!","他們把我們丟在這裡！"]],
  wounded:[["Medic! I'm hit!","Медик! Я ранен!","醫護兵！我中槍了！"],["Help! Don't leave me!","Помогите! Не бросайте меня!","救命！不要丟下我！"]],
  assault:[["Ура! Forward!","Ура! Вперёд!","烏拉！前進！"],["Move! For the Motherland!","Вперёд! За Родину!","前進！為了祖國！"],["For home! Keep moving!","За дом! Вперёд!","為了家園！繼續前進！"],["Come on, lads!","Давайте, парни!","弟兄們，跟上！"],["One step at a time!","Шаг за шагом!","一步一步來！"]]
 },
 tw:{
  idle:[["When can we finally get some rest?","靠北，什麼時候才能休息？"],["Leave is for taking the family on a trip.","休假一定要帶家人去旅行。"],["Mum keeps asking when I am coming home.","我媽又問我什麼時候回家。"],["This coffee is bloody awful.","這咖啡有夠難喝。"],["When this is over, I just want a proper night's sleep.","等這一切結束，我想好好睡一覺。"],["My girlfriend told me to come back in one piece.","我女朋友叫我一定要平安回去。"],["I used to complain about ordinary life. Now I miss it.","以前覺得日常生活很煩，現在反而很想念。"]],
  contact:[["Contact! Enemy ahead!","接觸！前方有敵軍！"],["Enemy spotted!","注意！敵人出現！"],["Damn it, we are taking fire!","靠北！受到攻擊！"]],
  stress:[["幹你娘! Get to cover!","姦恁娘！找掩護！"],["Shit! Incoming fire is heavy!","幹！火力太猛了！"],["Where is our support?","支援在哪裡？"]],
  wounded:[["Medic! I'm hit!","衛生兵！我中彈了！"],["Help! I'm wounded!","救我！我受傷了！"]],
  assault:[["Charge! Hold the line!","衝啊！守住陣地！"],["Move! Move! Move!","上！上！上！"],["Taiwan No.1!","台灣第一！"],["This is our home. Hold fast!","這是我們的家園，守住陣地！"],["For the bubble tea!","為了珍珠奶茶！"],["For the night market!","為了夜市！"],["One last push, then stinky tofu!","再衝一次，打完去吃臭豆腐！"],["Protect the 7-Eleven!","守住便利商店！"],["Taiwan, hold together!","台灣人，團結守住！"],["Come on! My tea is getting warm!","快點啦！我的奶茶都快不冰了！"]]
 },
 cn:{
  idle:[["I wonder when I can go home.","不知道什麼時候才能回家。"],["Mum keeps asking when I will find a girlfriend.","我媽又催我找女朋友了。"],["I will visit home as soon as I get leave.","等休假一定要回去看看。"],["This place is no place to live.","這地方真不是人待的。"],["I just want a quiet, ordinary life.","我只想安安穩穩過日子。"]],
  contact:[["Enemy contact!","發現敵情！"],["Enemy ahead!","前方有敵人！"],["Take cover!","注意隱蔽！"]],
  stress:[["Fuck! Get down!","我操！快找掩護！"],["Where is the ammunition?","彈藥呢？彈藥在哪裡？"],["Where the hell is our support?","支援到底在哪裡？"]],
  wounded:[["Medic! I'm wounded!","衛生員！我受傷了！"],["Help! I've been hit!","救命！我中彈了！"]],
  assault:[["Advance! Keep moving!","衝鋒！跟上！"],["Everyone forward!","全體前進！"],["Leave no man behind on the island!","登島後，一個弟兄都不能落下！"],["Keep moving. Keep your comrades close.","繼續前進，照顧身邊的戰友。"],["For the family waiting at home!","為了在家等候的家人！"],["Keep your heads up!","抬起頭，繼續前進！"],["Finish this and get some hotpot!","打完這仗去吃火鍋！"],["Don't let the squad leader get all the credit!","別讓班長獨佔功勞！"]]
 },
 il:{
  idle:[["Anyone seen the coffee?","מי ראה את הקפה?","有人看到咖啡嗎？"],["My family is waiting for my call.","המשפחה מחכה לשיחה שלי.","家人還在等我的電話。"],["Let's get everyone home safely.","בואו נחזיר את כולם הביתה בשלום.","讓大家都平安回家。"]],
  contact:[["Contact! Stay sharp!","מגע! להיות ערניים!","接敵！保持警覺！"],["Movement ahead!","תנועה מלפנים!","前方有動靜！"]],
  stress:[["Take cover! Keep your heads down!","לתפוס מחסה!","找掩護！不要探頭！"],["Where is our support?","איפה הסיוע שלנו?","我們的支援在哪裡？"]],
  wounded:[["Medic! We have a casualty!","חובש! יש פצוע!","醫護兵！有人受傷！"]],
  assault:[["Move together!","קדימה!","一起前進！"],["For our people!","למען העם שלנו!","為了我們的人民！"],["Stay with your team!","תישארו עם הצוות!","跟緊你的小隊！"],["Yalla! Keep moving!","יאללה! קדימה!","走吧！繼續前進！"],["For the team!","בשביל הצוות!","為了小隊！"],["Let's get home in one piece!","בואו נחזור הביתה בשלום!","大家都要平安回家！"]]
 },
 ps:{
  idle:[["I want to see my family again.","أريد أن أرى عائلتي مجدداً.","我想再次見到家人。"],["Keep the children away from danger.","أبعدوا الأطفال عن الخطر.","不要讓孩子靠近危險。"],["We need a future beyond this war.","نحتاج إلى مستقبل بعد هذه الحرب.","我們需要一個不再有戰爭的未來。"]],
  contact:[["Contact ahead!","اتصال أمامنا!","前方接敵！"],["Stay alert!","ابقوا متيقظين!","保持警覺！"]],
  stress:[["Take cover!","احتموا!","找掩護！"],["Protect the civilians!","احموا المدنيين!","保護平民！"]],
  wounded:[["Medic! Help!","مسعف! ساعدوني!","醫護兵！救命！"]],
  assault:[["Move together!","تحركوا معاً!","一起前進！"],["Hold your ground!","اثبتوا في مواقعكم!","守住陣地！"],["Look after one another!","اعتنوا ببعضكم!","互相照應！"],["Yalla! Stay together!","يلا! ابقوا معاً!","走吧！保持隊形！"],["For the people waiting at home!","من أجل من ينتظروننا في البيت!","為了在家等我們回去的人！"],["Keep moving, brothers!","واصلوا التقدم يا إخوة!","弟兄們，繼續前進！"]]
 },
 ir:{
  idle:[["I miss home and the mountains.","دلم برای خانه و کوه‌ها تنگ شده.","我想念家鄉和山。"],["I hope this ends without more loss.","امیدوارم این ماجرا بدون تلفات بیشتر تمام شود.","希望一切不要再有更多傷亡。"],["Someone owes me a proper cup of tea.","یکی به من یک چای درست حسابی بدهکار است.","有人欠我一杯正經的茶。"]],
  contact:[["Contact! Front!","تماس! جلو!","接敵！正前方！"],["Movement ahead!","حرکت در جلو!","前方有動靜！"]],
  stress:[["Take cover!","پناه بگیرید!","找掩護！"],["Where is the support?","پشتیبانی کجاست؟","支援在哪裡？"]],
  wounded:[["Medic! I'm wounded!","امدادگر! زخمی شدم!","醫護兵！我受傷了！"]],
  assault:[["Keep moving!","به حرکت ادامه دهید!","繼續前進！"],["Stay together!","کنار هم بمانید!","保持隊形！"],["Yalla, move!","یالا، حرکت کنید!","走吧，前進！"],["For the ones waiting at home!","برای کسانی که در خانه منتظرند!","為了在家等待的人！"],["Keep your courage!","شجاع بمانید!","保持勇氣！"]]
 },
 us:{
  idle:[["I could use a decent coffee.","I could use a decent coffee.","真想喝杯像樣的咖啡。"],["Tell my folks I'll call when we get a signal.","Tell my folks I'll call when we get a signal.","有訊號時我會打電話給家人。"],["One day at a time. Bring everyone home.","One day at a time. Bring everyone home.","一步一步來，讓大家平安回家。"]],
  contact:[["Contact front!","Contact front!","正前方接敵！"],["Eyes up! Movement!","Eyes up! Movement!","注意！發現動靜！"]],
  stress:[["Get down! Incoming!","Get down! Incoming!","趴下！有來襲火力！"],["Need support over here!","Need support over here!","這裡需要支援！"]],
  wounded:[["Medic! Man down!","Medic! Man down!","醫護兵！有人倒下！"]],
  assault:[["Let's move! Cover each other!","Let's move! Cover each other!","前進！互相掩護！"],["Move out!","Move out!","出發！"],["For the team! Move!","For the team! Move!","為了全隊！前進！"],["Let's go earn our dinner!","Let's go earn our dinner!","出發，掙我們的晚餐！"],["Nobody gets left behind!","Nobody gets left behind!","任何人都不能被留下！"],["This is what we trained for!","This is what we trained for!","這就是我們訓練的目的！"]]
 }
};
function voiceFaction(p){const k=G.P[p].key;return VOICE_LINES[k]||VOICE_LINES.ua}
function voiceSay(p,kind,unit){
 const pack=voiceFaction(p),pool=pack[kind];if(!pool||!pool.length)return;
 const lang=window.IRON_LINE_I18N?.getLanguage?.()||(localStorage.getItem("ironLineLang")||"en");
 let line=pool[Math.floor(R()*pool.length)];
 if(kind==="idle"&&G.camp&&unit){
  const member=unit.m.find(m=>m.rid),C=campSave(),record=member&&C.roster.concat(G.recs||[]).find(r=>r.id===member.rid);
  if(record){ensureSoldierRecord(record);const memory=record.memory,thought={
   family:["I keep thinking about home.","我一直在想家。"],
   veteran:["Another day. Keep the others alive.","又一天過去了，先照顧好身邊的人。"],
   young:["I wonder when I can go home.","不知道何時才能回家。"],
   cynic:["Another order… hope supplies actually arrive.","又一份命令……希望這次真的有補給。"],
   patriot:["We are defending our home.","我們正在保衛自己的家園。"],
   joker:["When this is over, I am taking a long holiday.","戰爭結束後，我要放個長假。"]
  ,idealistic:["There has to be a better way than this.","一定有比戰爭更好的解決方法。"],
   quiet:["No point wasting words. Watch the line.","不必多說，留意防線。"],
   medic:["Stay with me. I still have work to do.","撐住，我還有工作要做。"],
   bookworm:["I had a book waiting on my desk.","我的書桌上還有一本未看完的書。"],
   musician:["I promised I'd play that song again.","我答應過會再奏一次那首歌。"],
   optimist:["We'll see the morning. We always do.","我們會看到明天的早晨，一定會。"],
   worrier:["I should have written home yesterday.","我昨天就應該寫信回家。"],
   stoic:["Breathe. One thing at a time.","呼吸，一件事一件事處理。"],
   peacemaker:["I hope they find a way to stop this.","希望他們終有辦法讓這一切停止。"],
   mechanic:["Listen to that engine. She's still got life.","聽聽引擎聲，它還能繼續跑。"],
   dreamer:["After this, I want to see the mountains.","這一切結束後，我想去看看群山。"],
   protector:["Stay behind me. That's an order.","躲在我身後，這是命令。"],
   hothead:["Come on then!","來吧！"],
   storyteller:["This will make one hell of a story.","這一定會成為一個驚人的故事。"],
   leader:["Keep them together. Nobody gets left behind.","保持隊形，任何人都不能被留下。"],
   homesick:["I miss the sound of my own street.","我想念家鄉街道的聲音。"]
  };const chosen=thought[record.personality]||thought.family;let en=chosen[0],zh=chosen[1];
   if(memory.comradesLost>0){en="I won't forget the ones who never made it home.";zh="我不會忘記那些再也沒能回家的人。"}
   else if(memory.wounds>0){en="I've been wounded. Still here.";zh="我受過傷，但我還在這裡。"}
   else if(memory.deployments>1){en="Back at the front again. This time, stay sharp.";zh="又一次回到前線。這次要更加小心。"}
   line=[en,"",zh];
  }
 }
 const textLine=Array.isArray(line)?(lang==="zh"?(line.length>=3?(line[2]||line[0]):(line[1]||line[0])):line[0]):line;
 if(kind==="assault"){
  const cultural=G.P[p].key==="ru"?"УРА!":G.P[p].key==="ua"?"ВПЕРЕД!":"";
  toast((cultural?cultural+"  ·  ":"")+(lang==="zh"?(line.length>=3?(line[2]||line[0]):(line[1]||line[0])):line[0]),2600,"assault");return;
 }
 if(kind==="wounded"){const casualty=G.cas[G.cas.length-1];if(casualty&&casualty.p===p){say(casualty,textLine,2.8);return;}}
 const speaker=unit&&unit.m.find(m=>m.hp>0);
 if(speaker){say(speaker,textLine,kind==="idle"?3.6:2.8);return;}
 toast(textLine,kind==="idle"?3600:2800);
}
function voiceTick(dt){
 if(!G||G.over||G.pause)return;
 G.voice=G.voice||{idle:8+R()*5,contact:false,cas:0,stress:0};
 const v=G.voice;v.idle-=dt;v.stress-=dt;
 const live=G.U.filter(u=>u.m.some(m=>m.hp>0));
 const near=live.some(a=>live.some(b=>a.p!==b.p&&a.lane===b.lane&&Math.abs(a.x-b.x)<27));
 const wounded=G.cas.length;
 if(wounded>v.cas){const c=G.cas[G.cas.length-1];voiceSay(c?c.p:G.me,"wounded");v.cas=wounded;v.idle=Math.max(v.idle,5);return}
 if(near&&!v.contact){const u=live.find(a=>live.some(b=>a.p!==b.p&&a.lane===b.lane&&Math.abs(a.x-b.x)<27));if(u)voiceSay(u.p,"contact",u);v.contact=true;v.idle=Math.max(v.idle,5);return}
 if(!near)v.contact=false;
 const pinned=live.some(u=>u.m.some(m=>m.hp>0&&(m.pin||0)>55));
 if(pinned&&v.stress<=0){const u=live.find(x=>x.m.some(m=>m.hp>0&&(m.pin||0)>55));if(u){voiceSay(u.p,"stress",u);v.stress=12;return}}
 if(!near&&!G.deploy&&v.idle<=0&&live.length){const u=live[Math.floor(R()*live.length)];voiceSay(u.p,"idle",u);v.idle=10+R()*12}
}

const WEATHER_TYPES={clear:{label:"Clear skies",labelZh:"晴朗",kind:"clear",vision:1,accuracy:1,move:1},overcast:{label:"Overcast",labelZh:"陰天",kind:"overcast",vision:.98,accuracy:.99,move:1},rain:{label:"Rain",labelZh:"下雨",kind:"rain",vision:.88,accuracy:.94,move:.94},storm:{label:"Thunderstorm",labelZh:"雷暴",kind:"storm",vision:.68,accuracy:.84,move:.82},fog:{label:"Ground fog",labelZh:"地面濃霧",kind:"fog",vision:.64,accuracy:.88,move:.98},snow:{label:"Snowfall",labelZh:"降雪",kind:"snow",vision:.84,accuracy:.93,move:.88},haze:{label:"Heat haze",labelZh:"熱霾",kind:"haze",vision:.86,accuracy:.94,move:.98},dust:{label:"Dust haze",labelZh:"塵霾",kind:"dust",vision:.72,accuracy:.86,move:.91},sandstorm:{label:"Sandstorm",labelZh:"沙塵暴",kind:"sandstorm",vision:.52,accuracy:.76,move:.82},humid:{label:"Humid coastal haze",labelZh:"沿岸濕霧",kind:"haze",vision:.86,accuracy:.95,move:.98}};
const CAMPAIGN_WEATHER={ukraine:["overcast","rain","fog","snow","haze"],taiwan:["humid","rain","storm","fog","overcast"],"israel-palestine":["haze","dust","rain","overcast","clear"],"iran-usa":["haze","dust","sandstorm","storm","overcast"]};
const campaignWeather=(key,stage)=>{const pool=CAMPAIGN_WEATHER[key]||CAMPAIGN_WEATHER.ukraine,id=pool[Math.min(Math.max(0,stage|0),pool.length-1)];return Object.assign({id},WEATHER_TYPES[id])};
const weatherForTheatre=theatre=>{const pool=theatre==="taiwan"?["humid","rain","storm","clear"]:theatre==="donbas"?["overcast","rain","fog","snow"]:["clear","overcast","haze","dust"];const id=pool[Math.floor(R()*pool.length)];return Object.assign({id},WEATHER_TYPES[id])};
function drawWeatherOverlay(){const w=G?.weather;if(!w)return;const kind=w.kind;if(kind==="overcast"||kind==="haze"||kind==="fog"||kind==="sandstorm"||kind==="storm"){cx.fillStyle=kind==="overcast"?"#8b928f12":kind==="haze"?"#c2a66a20":kind==="fog"?"#d6d9d333":kind==="sandstorm"?"#b88e4b42":"#3c465044";cx.fillRect(0,0,W,H)}if(kind==="fog"){const grad=cx.createLinearGradient(0,TOP,0,H);grad.addColorStop(0,"#d9ddd122");grad.addColorStop(.6,"#d9ddd155");grad.addColorStop(1,"#d9ddd111");cx.fillStyle=grad;cx.fillRect(0,TOP,W,H-TOP)}const count=kind==="storm"||kind==="sandstorm"?90:kind==="rain"?58:kind==="snow"?44:kind==="dust"?38:0;if(!count)return;cx.save();cx.lineWidth=kind==="snow"?1.5:1;for(let i=0;i<count;i++){const x=(i*83+G.t*(kind==="snow"?8:kind==="dust"?5:24))%(W+30)-15,y=(i*47+G.t*(kind==="snow"?14:kind==="dust"?7:62))%(H+20)-10;if(kind==="snow"){cx.fillStyle="#e9eee8aa";cx.beginPath();cx.arc(x,y,1+(i%3)*.45,0,TAU);cx.fill()}else{cx.strokeStyle=kind==="dust"||kind==="sandstorm"?"#d2b68155":"#c5d5dd66";cx.beginPath();cx.moveTo(x,y);cx.lineTo(x-(kind==="dust"?5:4),y+(kind==="dust"?1:9));cx.stroke()}}cx.restore()}
function start(options={}){const mode=pick.mode,me=0,preBattle=!options.skipDeployment;
 const side=i=>{const key=i===0?pick.player:pick.enemy,a=(ASSIGNMENTS[key]||[]).find(x=>x[0]===(i===0?pick.assignment:(ASSIGNMENTS[key]||[])[0]?.[0]));return {key,D:SIDES[key],assignment:a?.[3]||{},morale:100,sup:mode==="defend"?420:380,supplyScale:SIDES[key].supplyScale||1,cd:{},up:{},xp:0,pts:0,dir:i?-1:1}};
 const ai=AI_LEVELS[pick.ai]||AI_LEVELS[1];G={t:0,mode,custom:true,supplyIncomeRate:({low:3,medium:5,high:8}[pick.supplyIncome]||5),supplyIncomeSetting:pick.supplyIncome,battleId:"custom-"+Date.now()+"-"+Math.floor(Math.random()*1000000),recs:[],used:new Set(),fowEnabled:mode!=="pvp",me,theatre:pick.theatre,map:pick.map,P:[side(0),side(1)],stats:[blankCombatStats(),blankCombatStats()],personnel:[],U:[],fx:[],shots:[],bombs:[],scars:[],armed:[null,null],sel:null,over:false,pause:preBattle,deploy:preBattle,deploymentBudget:[260,260],deploymentSpent:[0,0],wave:0,waveT:ai.wave,counter:false,uid:0,ai:ai.cadence,aiLevel:pick.ai,aiCadence:ai.cadence,aiWave:ai.wave,aiTendency:ai,cas:[],mines:[],blood:[],helis:[],saved:[0,0],voice:{idle:8+R()*5,contact:false,cas:0,stress:0}};
 G.P[1].sup=mode==="pvp"?380:ai.supply;G.weather=weatherForTheatre(pick.theatre);buildMap(pick.theatre);layout();cam.y=0;cam.x=clampCam(FRONT);
 hideScreens();$("end").style.display="none";$("hud").style.display="block";$("upg").style.display="none";$("dock2").style.display=mode==="pvp"?"block":"none";$("pause").textContent="Pause";$("pause").disabled=true;
 $("n1").textContent=G.P[0].D.short;$("n2").textContent=G.P[1].D.short;drawFlag($("f1"),G.P[0].key);drawFlag($("f2"),G.P[1].key);
 decks=[null,null];deck(0,$("cards"));if(mode==="pvp")deck(1,$("cards2"));panel();requestAnimationFrame(()=>layout());
 const tx=G.covers.filter(c=>c.type==="trench");[0,1].forEach(p=>{if(mode==="defend"&&p!==me)return;const c=tx.find(c=>c.lane===1&&(p?c.x>LEN/2:c.x<LEN/2)),startX=c?c.x:(p?LEN-22:22),u=spawn(p,"rifle",1,true,startX);if(c)dig(u,c);u?.m.forEach(m=>{const q=slot(u,m,u.m.indexOf(m));m.x=q.x;m.y=q.y})});
 panel();cbar();$("cbar").style.display="flex";
 toast(uiText("PRE-BATTLE DEPLOYMENT · Position your force, then START BATTLE. AI will remain inactive until the battle begins.","戰前部署 · 先安排部隊位置，再按「開始戰鬥」。AI 只會在正式開戰後行動。"),5200);
 try{ac=ac||new AudioContext();ac.resume();window.IRON_LINE_AUDIO?.init()}catch(e){}}
