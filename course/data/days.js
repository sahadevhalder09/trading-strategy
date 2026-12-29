/* দিন ধরে সব কথা। একটা দিন = একটা { }। নতুন দিন সবার নিচে বসবে।
   d       : তারিখ      title : সেদিনের এক লাইন
   courses : সেদিন কোন course-এর কাজ হলো। প্রতিটায়
     line = এক লাইনে কী হলো, thought = কী ভেবেছিলাম, result = কী হলো, learn = শেখা
     res  = learn | noentry | wrong | sl | tp | cost | mid (প্রথম TP বা প্রথম SL ছোঁয়ার আগেই বন্ধ, লাভে হলেও: ঠিকও না, ভুলও না) | live (trade তখনও খোলা, ফল এলে বদলাও)
     imgs = [["ছবি.webp","লেখা"]], প্রথমটা timeline-এ দেখায়
   note    : (দরকার হলে) তারিখের পাতার উপরে এক লাইন, যেমন পরে জানা কোনো trade
   পুরো কথা chat.js-এ, এখানে আবার লিখতে হয় না। */
window.DAYS=[
{d:"2026-12-13",title:"শুরু: liquidity কোথায় জমে",courses:{sweep:{
  line:"Sweep চেনার 3টা ধাপ শেখা, আর 3740-এর উপরের plan।",
  thought:"দাম 3750-3756 পর্যন্ত উঠে ঘুরবে, তারপর 3740-এ ফিরলে short।",
  result:"রবিবার, market বন্ধ। ফল দেখা গেল পরের দিন।",
  learn:"Wick level পেরোয়, কিন্তু candle-এর body পেরোয় না।",res:"learn",
  imgs:[["d13-15m.webp","15m, 13 Dec-এর plan, ফলের আগের দিন"],["d13-1h.webp","1H, 13 Dec: উপরে আর নিচে কোথায় SL জমে আছে"]]}}},
{d:"2026-12-14",title:"3740-এর sweep মিলল, রাতে 3676-এর long কাটল",courses:{sweep:{
  line:"দিনে দিক মিলল কিন্তু entry হলো না। রাতে একটা long-এ SL লাগল।",
  thought:"দিনে: 3750-3756-এ sweep, তারপর পতন। রাতে: 3676-এ sweep হয়েছে, তাই long।",
  result:"দাম 3747.7 থেকেই ঘুরে 3688 ছুঁয়েছে, আমাদের দাগের আগে। রাতের long কেটেছে, কারণ 3676-এর নিচে আগেই 2-3টা close ছিল।",
  learn:"2টা বা বেশি close বাইরে মানে sweep না, level ভেঙেছে।",res:"sl",
  imgs:[["f-sweep.webp","15m, 14 Dec: 3740-এর উপরে sweep, তারপর পতন"],["f-three.webp","15m, 14 Dec রাত: level-এর নিচে close, তারপর SL"]]},
 retest:{
  line:"3676 ভেঙে ফিরে আটকাল, কিন্তু short কেউ নেয়নি।",
  thought:"1H close 3676-এর নিচে হলে, 3676-এ ফিরে আটকালে short।",
  result:"3টা close নিচে, দাম ফিরে আটকাল, তারপর 3655 পর্যন্ত। Sahadev ওখানে long নিয়েছিল, SL লেগেছে।",
  learn:"নিচ থেকে level-এ ফিরে আসা মানে retest। ওখানে short খুঁজি, long না।",res:"noentry",
  imgs:[["f-retest.webp","15m, 14 Dec রাত: রঙিন ঘরটা Sahadev-এর long"]]}}},
{d:"2026-12-15",title:"Reclaim-এর নিয়ম, আর খবরে বড় পতন",courses:{sweep:{
  line:"দুই দিকের দুটো plan, দাম কোনোটাতেই পৌঁছায়নি।",
  thought:"3641-এর নিচে wick হলে long। 3723-এর উপরে wick হলে short।",
  result:"দাম নিচে 3652-তেই থেমেছে, আর উপরে প্রায় 3710 পর্যন্ত গেছে।",
  learn:"Plan-এ trade না এলে বসে থাকাটাও ঠিক কাজ।",res:"noentry",
  imgs:[["d15-1025.webp","15m, 15 Dec সকাল 10:25: দিনের level"]]},
 reclaim:{
  line:"2য় সবুজ close-এর নিয়মটা এদিনই Sahadev-এর চোখে ধরা পড়ল।",
  thought:"\"1ম সবুজের পরে 2য় সবুজ যদি line-এর উপরে close করে, ওটাকে buyers confirmed ভেবে long নিতে পারি।\"",
  result:"সকালের ওঠাটা পরে দেখা, প্রায় 1:1.6। রাতে খবরের পতনের পর long বাদ রাখা হলো, দাম উঠে গেল 3703 পর্যন্ত।",
  learn:"1টা সবুজ যথেষ্ট না। 14 Dec রাতের long তাই টেকেনি।",res:"noentry",
  imgs:[["f-reclaim15.webp","15m, 15 Dec সকাল: 1 আর 2 হলো দুটো সবুজ close"]]},
 retest:{
  line:"3676-এ short-এর plan, সকালেই বাদ।",
  thought:"3676-এ ফিরে 15m close 3671-এর নিচে হলে short।",
  result:"সকাল 6টার পর 2টা বা বেশি close 3676-এর উপরে, তাই plan বাদ।",
  learn:"দাম ভাঙা level-এর উপরে টিকে গেলে ওটা আর retest না।",res:"noentry",
  imgs:[["d15-1025.webp","15m, 15 Dec সকাল 10:25"]]},
 range:{
  line:"রাতে দাম 3690 আর 3703-এর মাঝে আটকে, তাই অপেক্ষা।",
  thought:"3712-র উপরে wick, তারপর 3705-এর নিচে close হলে short।",
  result:"সেদিন কিছু হয়নি। 18 Dec ভোরে দাম 3719 ছুঁয়ে 3683-এর নিচে নামল, কিন্তু তখন আমরা chart দেখছিলাম না।",
  learn:"মাঝখানে trade না।",res:"noentry",
  imgs:[["d15-2216.webp","15m, 15 Dec রাত 10:16: range আর তিনটে plan"]]}}},
{d:"2026-12-18",title:"3661 সোজা ভাঙল, আর range-এর নিয়ম",courses:{sweep:{
  line:"3661-এ sweep হবে ভেবেছিলাম, দাম সোজা ভেঙে নেমে গেল।",
  thought:"3661-এর নিচে wick হয়ে দাম 3666-এর উপরে ফিরবে, তখন long।",
  result:"ধারণাটা ভুল ছিল। Close উপরে ফেরেনি, তাই কেউ ঢোকেনি।",
  learn:"Prediction-এ আটকে থেকো না, close যা বলে সেটাই।",res:"wrong",
  imgs:[["d18-1443.webp","1H, 18 Dec 2:43 PM: 3661 ভেঙে গেছে"],["d18-1230.webp","15m, 18 Dec দুপুর: long আর short, দুটো ধারণা"]]},
 reclaim:{
  line:"3641 ফিরে পেয়ে দাম 3680 পর্যন্ত উঠেছিল, আমরা পরে দেখলাম।",
  thought:"এবার 3641-এ ফিরলেও শক্ত লাল 1H candle-এর পরে long বাদ।",
  result:"রাতে 3641 ভেঙে আবার ফিরে এল। ফলটা পরদিন দেখা গেল।",
  learn:"17 Dec-এর ওঠাটা তখনকার নিয়মে ধরা যেত না।",res:"noentry",
  imgs:[["d18-review.webp","1H, 18 Dec: 1 হলো ভাঙা, 2 হলো ফিরে পাওয়া"]]},
 retest:{
  line:"3661 ভাঙল, retest-ও এল, কিন্তু close এল $6 দেরিতে।",
  thought:"3652-3654-এ উঠে লাল 15m close হলে short, SL 3657, TP 3641।",
  result:"লাল close হলো 3646-এ। SL 11 দূরে, target মাত্র 5 দূরে, তাই বাদ।",
  learn:"1:2 না থাকলে ছেড়ে দাও, দিক ঠিক হলেও।",res:"noentry",
  imgs:[["d18-1541.webp","15m, 18 Dec 3:41 PM: retest হলো, close দেরিতে"],["d18-1450.webp","1H, 18 Dec 2:50 PM: 3661 ভেঙে নিচে"]]},
 range:{
  line:"Sahadev-এর প্রশ্ন থেকে range-এর নিয়ম তৈরি হলো।",
  thought:"\"এরকম ranging market-এ কিছু rules বানিয়ে trade নিতে পারি?\"",
  result:"6টা নিয়ম লেখা হলো। সেদিনের range London খুলতেই ভেঙে গেল, trade হয়নি।",
  learn:"দুই ধার 2 বার করে না ছুঁলে ওটা এখনও range না।",res:"noentry",
  imgs:[["d18-range-rules.webp","1H, 18 Dec: পুরনো range আর নতুন সম্ভাব্য range"],["d17-two-sweeps.webp","1H, 17 Dec-এর range, 18 Dec-এ দাগানো"]]}}},
{d:"2026-12-19",title:"সপ্তাহের শেষ: 3641 ভেঙে আবার ফেরা",courses:{reclaim:{
  line:"3641 ফিরে পেয়ে দাম প্রায় $14 উঠল, আমরা ছিলাম না।",
  thought:"শক্ত লাল candle-এর পরে 3641-এ long বাদ, এটা আগেই বলা ছিল।",
  result:"2য় সবুজ close এল 3646-এর উপরে, আর দাম উঠল।",
  learn:"বাদ দিলাম, দাম উঠল: এটা দ্বিতীয়বার। তবু দুবার দেখে নিয়ম বদলানো হয়নি।",res:"noentry",
  imgs:[["d19-range.webp","15m, 19 Dec: সবুজ বাক্সে 3641 ফিরে পাওয়া"]]},
 retest:{
  line:"3641 ভাঙার short plan, নিলে SL লাগত।",
  thought:"3641-এ ফিরে আটকালে short, SL 3647, TP 3620।",
  result:"দাম 3628-এ থেমে জোরে ফিরে এল, 3620 ছোঁয়নি। কেউ ঢোকেনি।",
  learn:"ভাঙার পরেও দাম ফিরে আসতে পারে।",res:"wrong",
  imgs:[["d19-range.webp","15m, 19 Dec: আগের রাতে 3628, তারপর ফেরা"]]},
 range:{
  line:"সোমবারের জন্য 3648-3663 range-এর plan।",
  thought:"মাঝখানে trade না। ধারে wick আর close ভিতরে হলে তবেই।",
  result:"সোমবার দাম খুলেই 3663 পেরিয়ে 3690 পর্যন্ত গেল। Range শুরুতেই শেষ।",
  learn:"Range ভেঙে গেলে তার plan-ও বাদ।",res:"noentry",
  imgs:[["d19-range.webp","15m, 19 Dec: 3648-3663 range"]]}}},
{d:"2026-12-22",title:"2 বার retrace, আর রাতে chart-এর খেলা",courses:{sweep:{
  line:"দাম 3595.2 থেকে ফিরল, কিন্তু entry-র শর্ত বেশি কড়া ছিল।",
  thought:"3594-এর একটু উপরে wick, তারপর 3592-3593.5-এ লাল close হলে short।",
  result:"Close হয়েছে 3590.6 আর 3590.4-এ, সীমার নিচে। Entry হয়নি, দাম পরে 3582.7।",
  learn:"দিক ঠিক থাকলেও শর্ত খুব সরু হলে ঢোকা যায় না।",res:"noentry",
  imgs:[["d22-1652.webp","15m, 22 Dec 4:52 PM: 3595.2 ছুঁয়ে ফেরা"],["d22-1135.webp","15m, 22 Dec সকাল 11:35: দিনের plan"]]},
 reclaim:{
  line:"দিনে long হলো না, রাতে দেখা গেল ভাঙাটা মিথ্যে ছিল।",
  thought:"3594-এর উপরে close হয়ে একটু ফিরলে long।",
  result:"3594-এর উপরে close হয়নি। রাতে দাম 3567.9 থেকে ফিরে 2টা সবুজ close দিল, তারপর 3621.9।",
  learn:"ভাঙা level-এর উপরে 2টা সবুজ close মানে ভাঙাটা হয়তো নকল। এটা ফল জানার পরে দেখা।",res:"learn",
  imgs:[["f-false.webp","15m, 22 Dec রাত: 1 আর 2 হলো দুটো সবুজ close"],["d22-1649.webp","15m, 22 Dec 4:49 PM: দাম ঠিক 3594-এ"]]},
 retest:{
  line:"দিনভর কয়েকটা retest-এর plan, একটাতেও entry হয়নি।",
  thought:"সকালে: 3613-এ ফিরে লাল close হলে short। বিকেলে: 3587.5 ভাঙলে short।",
  result:"দাম 3612.67 থেকে ঘুরল, 33 cent-এর জন্য 3613 ছোঁয়নি। বিকেলে retest না দিয়েই 3573.7-এ নেমে গেল।",
  learn:"দিক ঠিক হলেও entry না এলে trade নেই।",res:"noentry",
  imgs:[["d22-1247.webp","15m, 22 Dec 12:47 PM: তিনটে plan"],["d22-1606.webp","15m, 22 Dec 4:06 PM: retest চলছে"]]},
 range:{
  line:"3589-3604.5 range-এর উপরের ধার থেকে short-এর plan।",
  thought:"3602-3604.5-এ wick, তারপর লাল close হলে short।",
  result:"দাম আর 3602-তে ওঠেনি, range নিচে ভেঙে গেল।",
  learn:"দাম ধারে না এলে trade নেই।",res:"noentry",
  imgs:[["d22-1513.webp","15m, 22 Dec 3:13 PM: range-এর দুই ধার"]]},
 "two-retrace":{
  line:"Sahadev নিজের pattern লিখল, আর paper trade-এ target লাগল।",
  thought:"\"Breakout-এর পর 2 বার retrace করলে market আবার সেই trend continue করে।\"",
  result:"Entry 3591.1, target 3575.4 লেগেছে। কিন্তু entry ছিল লাল close-এর আগে, আর SL বেঁচেছে মাত্র $0.6-এর জন্য।",
  learn:"দিক ঠিক ছিল, entry আর SL নিয়মের বাইরে। নিয়মে sell 3587.9, SL 3594.3।",res:"tp",
  imgs:[["f-two.webp","15m, 22 Dec: 1 আর 2 হলো দুটো retrace"],["d22-note.webp","Sahadev-এর হাতে লেখা নোট, 22 Dec"]]}}},
{d:"2026-12-23",title:"সকালে মিথ্যে ভাঙা, বিকেলে range",courses:{sweep:{
  line:"দাম সকালের high পেরিয়ে 3613.6 থেকে ফিরল, short হলো না।",
  thought:"2:30 PM-এর candle লাল close হলে এটা sweep, তখন 3610-এ short।",
  result:"Candle-টা সবুজ close করল, তাই entry নেই। দাম পরে 3602.5-এ নেমেছে।",
  learn:"দিক মিললেও trade না হলে সেটা জেতা হিসেবে গোনা হয় না।",res:"noentry",
  imgs:[["d23-1436.webp","15m, 23 Dec 2:36 PM: 3613.6 থেকে ফেরা"]]},
 reclaim:{
  line:"3585-এর নিচে টিকল না, আর Sahadev-এর long-এ target লাগল।",
  thought:"2টা সবুজ close, তারপর একটু ফেরা, তারপর long।",
  result:"Sahadev 1ম সবুজের পরেই 3590.9-এ ঢুকল, target 3607.9 লেগেছে। Claude-এর কড়া সীমায় entry হয়নি, 15 cent-এর জন্য।",
  learn:"লাভ হলেই entry ঠিক ছিল, এমন না। নিয়মের entry হতো 3594।",res:"tp",
  imgs:[["f-early.webp","15m, 23 Dec: আগেভাগে entry 3590.9 আর ঠিক entry 3594"],["d23-1159.webp","15m, 23 Dec 11:59 AM: দাম একটু ফিরেছে, candle তখনও লাল"]]},
 retest:{
  line:"সকালে short বাদ দিয়ে loss বাঁচল, দুপুরের long cost-এ বন্ধ।",
  thought:"3585 ভাঙলে 3586-3588-এ ফিরে লাল close হলে short।",
  result:"Candle সবুজ close করল 3589.1-এ, plan বাদ। দুপুরে Sahadev-এর 3606.8-এর long 3613.6 পর্যন্ত গিয়ে cost-এ বন্ধ।",
  learn:"Close-এর অপেক্ষা না করলে সকালের short-এ loss হতো।",res:"cost",
  imgs:[["d23-1045.webp","15m, 23 Dec 10:45 AM: সবুজ close, short বাদ"],["d23-1414.webp","15m, 23 Dec 2:14 PM: 3602.4 ছুঁয়ে ফেরা"]]},
 range:{
  line:"3602-3612-এর সরু range-এ দুটো long, একটায় SL।",
  thought:"1মটা নিচের ধারে 3603.6-এ, 2য়টা মাঝখানে 3605.4-এ।",
  result:"1মটায় target লাগেনি, কোন দামে বন্ধ হয়েছে জানা নেই। 2য়টায় SL লেগেছে।",
  learn:"দুটোই candle close-এর আগে নেওয়া। আগে ধার, তারপর close, তারপর entry।",res:"sl",
  imgs:[["rg-two.webp","15m, 23 Dec: 1 নিচের ধারে, 2 মাঝখানে"],["d23-1451.webp","15m, 23 Dec 2:52 PM: 3602-এ দুই দিকের plan"]]},
 "two-retrace":{
  line:"বড় আকারে একই pattern হচ্ছিল, কিন্তু ঢোকা হয়নি।",
  thought:"3621.9, তারপর 3612.2: দুবার আটকেছে। কিন্তু 1:2-এর জন্য 3562 চাই।",
  result:"দাম রাতে 3568 পর্যন্ত নেমেছে, 3562 ছোঁয়নি।",
  learn:"Pattern মিললেও 1:2 না থাকলে বাদ।",res:"noentry",
  imgs:[["d23-0932.webp","15m, 23 Dec সকাল 9:32: 3621.9, তারপর 3612.2"]]}}},
{d:"2026-12-24",title:"দিক ঠিক, কিন্তু entry আসেনি",
 note:"28 Dec-এ জানা গেল, এই দিন বিকেলে Sahadev-এর নিজের একটা sell-ও ছিল: 3644.9 থেকে 3637.7, লাভে বন্ধ। SL কোথায় ছিল মনে নেই, কারণও লেখা নেই, তাই কোনো strategy-তে গোনা হয়নি।",
 courses:{reclaim:{
  line:"আগের রাতে আবার মিথ্যে ভাঙা, দেখা গেল সকালে।",
  thought:"সকালের chart-এ দেখা: খবরে 3568, তারপর 2টা সবুজ close।",
  result:"দাম আর সেখানে ফেরেনি, 24 Dec-এ 3661.8 পর্যন্ত উঠেছে।",
  learn:"এটা ফল দেখার পরে পাওয়া। আমাদের নিয়মে খবরের সময় কোনো trade খোলা থাকে না।",res:"learn",
  imgs:[["d23-night.webp","15m, 24 Dec সকালের chart: আগের রাতে 3568, তারপর ওঠা"]]},
 retest:{
  line:"দিক দুবার মিলল, কিন্তু entry আসেনি।",
  thought:"উপরে ভাঙার পর একটু ফিরলে long: আগে 3629.5-এ, পরে 3648.5-এ।",
  result:"1মবার দাম 3632.6-এর নিচে নামেনি। 2য়বার সবুজ close হলো 3651-এ, সীমার উপরে। তারপর 3662.6। বিকেলের শেষ দুটো plan-এও entry আসেনি, 28 Dec-এর chart-এ দেখা গেল।",
  learn:"নতুন ভাবনা: সবুজ close-এর দামেই entry, যদি 1:2 থাকে। এখনও যাচাই হয়নি।",res:"noentry",
  imgs:[["d24-1238.webp","15m, 24 Dec 12:38 PM: 3645-3648.5-এ ফেরার plan"],["d24-1442.webp","15m, 24 Dec 2:42 PM: শেষ দুটো plan"]]},
 range:{
  line:"23 Dec-এর মাঝখানের long-টা SL-এ কেটেছিল, Sahadev জানাল।",
  thought:"\"SL-এ কেটেছে।\"",
  result:"SL না সরিয়ে রাখাটা ঠিক কাজ ছিল। দাম পরে 3568 পর্যন্ত নেমেছিল।",
  learn:"ভুল ছিল জায়গা: range-এর মাঝখান, আর লাভ মাত্র 1:1.2।",res:"learn",
  imgs:[["f-middle.webp","15m, 23 Dec বিকেল: মাঝখানে entry, SL লেগেছে"]]}}},
{d:"2026-12-25",title:"Call-এ প্রশ্ন আর উত্তর, zone আঁকা শেখা",courses:{reclaim:{
  line:"Call-এর প্রশ্নে মিথ্যে ভাঙা ঠিক চিনল Sahadev।",
  thought:"Level ভেঙে 2টা সবুজ close আবার উপরে: সত্যি ভাঙা, না মিথ্যে?",
  result:"Sahadev বলল মিথ্যে, আর SL low-এর নিচে। দুটোই ঠিক।",
  learn:"SL সবচেয়ে নিচের wick-এর নিচে। একটু ফেরার পরে ঢুকলে ওই ফেরার low-এর নিচে।",res:"learn",
  imgs:[["f-false.webp","22 Dec-এর chart-এ এই একই আকার, call-এ দেখানো ছবি না"]]}}},
{d:"2026-12-27",title:"ঠিক হলো, এখন শুধু sweep",courses:{sweep:{
  line:"Sahadev এই strategy-টা বেছে নিল: high-এ sweep, retrace, তারপর sell।",
  thought:"\"Let's follow only this strategy.\"",
  result:"Claude 5টা নিয়ম প্রস্তাব করেছে, পরের দিন সকালে Sahadev হ্যাঁ বলেছে। Level দাগ দেবে Claude, trade খুঁজবে Sahadev। আগে 20টা paper trade।",
  learn:"1:2 হলে 10টার 6টা ভুল হলেও 2 ভাগ হাতে থাকে (খরচ ধরা হয়নি)।",res:"learn",
  imgs:[["f-pdh.webp","15m, 14 Dec-এর chart, 27 Dec-এ দাগানো: 1 sweep, 2 বড় লাল, 3 retrace"]]},
 reclaim:{
  line:"দুটো আসল chart-এ reclaim ধাপে ধাপে দেখা।",
  thought:"Sahadev strategy-টা chart-এর সঙ্গে details-এ দেখতে চাইল।",
  result:"23 Dec-এরটা মিলেছে, 14 Dec-এরটা মেলেনি। তফাত: 2টা সবুজ close, না 1টা।",
  learn:"প্রশ্ন ছিল, দাম না ফিরে সোজা উপরে গেলে কী করবে? Lesson 3-এ উত্তর আছে।",res:"learn",
  imgs:[["f-reclaim.webp","15m, 23 Dec-এর chart: 1 মিথ্যে ভাঙা, 2 দুটো সবুজ close, 3 ফেরা আর entry"]]},
 range:{
  line:"হিসাবে দেখা গেল, range-এই সবচেয়ে বেশি trade।",
  thought:"\"কোন strategy-তে সবথেকে বেশি trade নিয়েছি?\"",
  result:"তখন জানা মোট 6টার 2টা range-এ: 1টা ভুল, 1টার ফল জানা নেই। Claude বলল range আপাতত বন্ধ রাখতে।",
  learn:"দুটোই candle close-এর আগে নেওয়া হয়েছিল।",res:"learn",
  imgs:[["rg-two.webp","15m, 23 Dec-এর chart: range-এর দুটো trade"]]},
 "two-retrace":{
  line:"সকালে এটাকেই আগে পরীক্ষা করার কথা, বিকেলে Sweep বেছে নেওয়া হলো।",
  thought:"Claude বলেছিল, 2 বার retrace-টাই আগে 20 বার পরীক্ষা করতে।",
  result:"Sahadev পরে শুধু Sweep বেছে নিল, তাই এটা আপাতত বন্ধ।",
  learn:"1টা ঠিক trade দেখে কিছু বলা যায় না।",res:"learn",
  imgs:[["f-two.webp","15m, 22 Dec-এর chart: এই pattern-এর একমাত্র নেওয়া trade"]]}}},
{d:"2026-12-28",title:"Sweep-এর গোনা শুরু, আর retest-এর 1ম paper trade",courses:{sweep:{
  line:"5টা নিয়মে হ্যাঁ। Low-তে sweep এল, কিন্তু 1:2 হলো না।",
  thought:"দাম আগের দিনের low 3607-এর উপরে ফিরে 3614.6-এ close করল, বড় সবুজ candle-এ। এবার 3607-3612-এ ফিরে সবুজ close দিলে buy, target 3620।",
  result:"সবুজ close এল 3617-এ। ওখান থেকে 3620 মাত্র 3 উপরে, SL প্রায় 8 নিচে, তাই বাদ। Sahadev নিজেই আগে বলেছে, এখন trade নেই। Claude বলেছিল 3600-র আগে 3620 আসবে, সেটা ভুল: 3597 আগে এসেছে।",
  learn:"সবুজ close এলেও 1:2 না থাকলে trade নয়। গোনা এখনও 0/20।",res:"noentry",
  imgs:[["d28-1015.webp","15m, 28 Dec 10:15 AM: zone-এর উপরে close, retrace-এর অপেক্ষা"],["d28-1031.webp","15m, 28 Dec 10:31 AM: সবুজ close 3617-এ, 3620 খুব কাছে"]]},
 retest:{
  line:"Zone-এর নিচে লাল close-এর আশায় Sahadev-এর sell, retest-এর 1 নম্বর paper trade।",
  thought:"সকাল 9:34-এ Sahadev বলল, দাম 3607 ছুঁয়ে শক্ত লাল candle দিলে sell। 10:55-এ আবার: এই লাল candle zone-এর নিচে close করলে sell।",
  result:"1মবার candle 3614.6-এ, zone-এর উপরে close করায় বাদ। পরেরবার sell 3604.5, SL 3620.9, TP 3573.1। দাম 3588 ছুঁয়ে ফিরেছে, SL নেমেছে 3607, তারপর 3602-এ। শেষে SL 3597-এ এনে সেখানেই লাভে বন্ধ, রাত 9:30-এ Sahadev জানাল। প্রথম TP বা প্রথম SL কোনোটাই ছোঁয়নি, তাই এটা ঠিকও না, ভুলও না। তবে দিকটা মিলেছে। সকালে Claude বলেছিল আগে 3568 আসবে, সেটা ভুল: 3607 আগে এসেছে, Sahadev যেমন ভেবেছিল।",
  learn:"4টা জিনিস মেলেনি: SL আর TP জানা গেছে entry-র পরে, entry মনে হচ্ছে candle close-এর একটু আগে, শুরুতে মাত্র 1:1.9, আর 6:30 PM-এর পরেও খোলা ছিল। শুরুর SL ধরলে লাভ 1:0.5-এরও কম।",res:"mid",
  imgs:[["d28-1055.webp","15m, 28 Dec 10:55 AM: entry-র আগের plan, candle তখনও খোলা"],["d28-1753.webp","15m, 28 Dec 5:53 PM: দাম 3595, high ক্রমশ নামছে"]]}}},
{d:"2026-12-29",title:"Retest sell-এ loss, তারপর নিয়ম শক্ত হলো",courses:{sweep:{
  line:"Sahadev-এর কথায় sweep-এর level 2টা থেকে 4টা হলো।",
  thought:"\"কেন আমরা high timeframe-এর strong high আর low ধরতে পারি না, যেমন 4H বা 1H?\" Claude রাজি: 4H নেব, 1H না, ওখানে high-low অনেক বেশি।",
  result:"\"হ্যাঁ, 4টা level।\" Sell: 3643.4 (আগের দিনের high) বা 3662.6 (4H high, 24 Dec)। Buy: 3581.7 (আগের দিনের low) বা 3568 (4H low, 22 আর 23 Dec দুদিনই ধরেছে)। বেলা 11:55 পর্যন্ত দাম একটাও ছোঁয়নি।",
  learn:"গোনা 0/20 ছিল, তাই নিয়ম বদলানোর এটাই ঠিক সময়। দিনের নিজের high-এ sweep, যেমন 9:15-র candle 3616.5 ছুঁয়ে ফিরল, এই 20টায় ধরা হবে না। আর strategy বাছা হবে শুধু কতবার জিতল দেখে না, ঝুঁকির তুলনায় গড়ে কত এল সেটাও দেখে।",res:"learn",
  imgs:[["d29-4h.webp","4H, 29 Dec: দুটো 4H level 3662.6 আর 3568, সঙ্গে আগের দিনের 3643.4 আর 3581.7"],["d29-levels.webp","15m, 29 Dec 9:35 AM, ঠিক হওয়ার আগে: তখনও শুধু আগের দিনের 2টা level"]]},
 retest:{
  line:"Zone-এর একটু নিচে লাল close দেখে Sahadev-এর sell। SL লেগেছে, loss।",
  thought:"সকালের plan: দাম 3608.8-3615 zone-এ ফিরে বড় লাল close দিলে sell, target 3585। 9:10-এ Sahadev তখনই 3602-এ sell চাইল, Claude না বলল, মাত্র 1:1.2। 10:15 পর্যন্ত চারবার অপেক্ষা। তারপর: \"Zone-এর একটু নিচে close হয়েছিল, তাই আমি sell trade নিয়েছি।\"",
  result:"Sell 3608.46, SL 3617.06। TP প্রথমে 3596.83 (মাত্র 1:1.35), পরে সরিয়ে 3585.7 (1:2.6)। দাম 3603 পর্যন্ত নেমে ফিরে এল, 1:1-এর 3599.9 ছোঁয়নি। 11:15-র বড় সবুজ candle 3616.3-এ close করে zone ভাঙল, 11:51-তে Sahadev জানাল SL লেগেছে। পুরো 1 ভাগ ক্ষতি, অর্ধেক বন্ধের পরীক্ষাতেও একই ফল।",
  learn:"ভুলটা Claude-এর: ঢোকার candle-এর body মাত্র 0.7, আগের 5টার গড় 2.9। দুটো candle মিলিয়ে বড় ধরার ছাড়টা Claude দিয়েছিল। Sahadev যা ঠিক করেছে: close-এর অপেক্ষা, SL না সরানো, ভয়ে আগে বন্ধ না করা। নতুন নিয়ম (\"হ্যাঁ, রাখো\"): একটাই লাল candle, body আগের 5টার গড়ের চেয়ে বড়, close zone-এর নিচে, SL তার high-এর উপরে, 1:2। নতুন গোনা 0/20 থেকে।",res:"sl",
  imgs:[["rt-loss.webp","15m, 29 Dec: 1 = ঢোকার ছোট লাল candle, 2 = zone ভাঙা বড় সবুজ candle, তারপর SL"],["d29-1013.webp","15m, 29 Dec 10:13 AM, entry-র আগে: candle শেষ হতে 3 মিনিট বাকি"],["d29-1140.webp","15m, 29 Dec 11:40 AM: Sahadev-এর উঠতি line, আর উপরে-নিচে দুদিকের কারণ"],["d29-body.webp","15m, 29 Dec, পরে মাপা: ছোট লাল 0.7 আর বড় লাল 9.0"]]}}}
];
