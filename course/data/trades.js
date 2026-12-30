/* 20টা paper trade-এর হিসাব। Sahadev যে trade-ই নেয়, সেটা এখানে বসে, জিতুক বা হারুক, আগে জানাক বা পরে (30 Dec 2026 রাত 11টা)। নিয়ম বদলালেও গোনা শূন্য থেকে শুরু হয় না, কোন নিয়মে নেওয়া সেটা rules-এ লেখা থাকে।
   একটা trade = একটা লাইন।   res: tp | sl | cost | mid (ঠিকও না, ভুলও না) | open   r: কত R, আন্দাজ হলে est:1   told: কখন জানা গেছে
   video: ওই trade-এর ছোট video, videos/ folder-এ mp4 আর webp (ছবি) একই নামে
   পাতা নিজেই গোনে আর R যোগ করে, হাতে সংখ্যা লিখতে হয় না। */
window.TRADE_GOAL={sweep:20,retest:20};
window.TRADES=[
{d:"2026-12-28",course:"retest",side:"Sell",res:"mid",r:0.5,rules:"28 Dec-এর নিয়ম: zone-এর নিচে লাল close",told:"ভাবনা আগে বলা, ঢোকার খবর পরে"},
{d:"2026-12-29",course:"retest",side:"Sell",res:"sl",r:-1,rules:"29 Dec সকালের নিয়ম: দুটো লাল candle মিলিয়ে বড় ধরা চলত",told:"Plan আগে বলা, ঢোকার খবর পরে"},
{d:"2026-12-30",course:"retest",side:"Buy",res:"sl",r:-1,est:1,rules:"30 Dec-এর buy নিয়ম, কিন্তু signal-এর আগে ঢোকা",told:"ঢোকার পরে জানানো",video:{file:"trade-2026-12-30-retest-buy",title:"30 Dec, buy: signal-এর আগে ঢুকে SL",time:"1:10"}},
{d:"2026-12-30",course:"retest",side:"Sell",res:"tp",r:1.8,rules:"30 Dec-এর failed breakout নিয়ম",told:"ঢোকার পরে জানানো",video:{file:"trade-2026-12-30-retest-sell",title:"30 Dec, sell: target লাগা",time:"1:40"}},
];
