/* =========================================================
   多益 Part 7 閱讀測驗題庫
   由 index.html 載入。每個題組含文章 + 多選題 + 中文詳解 + 定位句。
   欄位：
     id       題組編號
     genre    文章類型（顯示用）
     label    單篇 / 雙篇
     passages [{title, text}]  文章（雙篇為兩篇）
     questions[{q, type, options[4], answer(0-3), explain, evidence}]
     evidence 必須是文章中「一字不差」的片段，交卷後會被反白
   ========================================================= */
const READING = [
  {
    id:"r1", genre:"電子郵件（公司通知）", label:"單篇",
    passages:[{title:"", text:
`From: Karen Willis, Facilities Manager
To: All Staff
Subject: North Parking Lot Closure

Dear all,

Please be advised that the north parking lot will be closed for resurfacing from Monday, June 8, through Wednesday, June 10. During this period, employees who normally park in the north lot should use the south lot or the street-level spaces behind Building C.

Because the south lot has limited capacity, we encourage staff to carpool or use public transportation if possible. Those who arrive after 9:00 A.M. may find no spaces available.

The north lot will reopen on Thursday, June 11. We apologize for any inconvenience and appreciate your cooperation.

Karen Willis
Facilities Manager`}],
    questions:[
      {q:"What is the purpose of the email?", type:"目的題",
       options:["To announce a change in working hours","To inform staff about a temporary parking closure","To introduce a new facilities manager","To request payment for parking permits"],
       answer:1,
       explain:"目的題看開頭。第一段就說明北停車場將封閉整修（closed for resurfacing）。(A) 工時、(C) 新主管、(D) 停車費都沒提到。",
       evidence:"the north parking lot will be closed for resurfacing"},
      {q:"Where should north lot users park during the closure?", type:"細節題",
       options:["In a nearby parking garage","In the south lot or behind Building C","At the train station","In the north lot as usual"],
       answer:1,
       explain:"細節題回原文定位。第一段明說改停南停車場或 C 棟後方。",
       evidence:"should use the south lot or the street-level spaces behind Building C"},
      {q:"What is suggested about the south lot?", type:"推論題",
       options:["It is larger than the north lot","It may fill up early in the morning","It is reserved for managers","It will also be closed"],
       answer:1,
       explain:"推論題要根據線索推。由「limited capacity（容量有限）」加上「九點後可能沒位子」可推知南場一早就會停滿。(A) 剛好相反。",
       evidence:"Those who arrive after 9:00 A.M. may find no spaces available"}
    ]
  },

  {
    id:"r2", genre:"公告（維修通知）", label:"單篇",
    passages:[{title:"", text:
`NOTICE — Elevator Maintenance

The elevators in the east wing will undergo their annual safety inspection on Saturday, March 14. Elevators 1 and 2 will be out of service from 8:00 A.M. to 12:00 P.M., and Elevators 3 and 4 from 1:00 P.M. to 5:00 P.M.

At least two elevators will remain in operation at all times. Please use the stairs if you are in a hurry. For questions, contact Building Management at extension 4400.`}],
    questions:[
      {q:"When will Elevators 3 and 4 be unavailable?", type:"細節題",
       options:["From 8:00 A.M. to 12:00 P.M.","From 1:00 P.M. to 5:00 P.M.","All day Saturday","From 8:00 A.M. to 5:00 P.M."],
       answer:1,
       explain:"陷阱在把 1、2 號（上午）和 3、4 號（下午）時段對調。題目問 3、4 號 → 下午 1 點到 5 點。",
       evidence:"Elevators 3 and 4 from 1:00 P.M. to 5:00 P.M."},
      {q:"What does the notice suggest people do if they are in a hurry?", type:"細節題",
       options:["Contact building management","Wait until the next day","Take the stairs","Use the west wing elevators"],
       answer:2,
       explain:"直接對應「趕時間請走樓梯」。",
       evidence:"Please use the stairs if you are in a hurry."}
    ]
  },

  {
    id:"r3", genre:"廣告", label:"單篇",
    passages:[{title:"", text:
`GreenLeaf Co-Working Space — Now Open Downtown!

Looking for a productive place to work? GreenLeaf offers flexible desks, private meeting rooms, and high-speed internet in the heart of the business district.

Membership options:
- Day Pass: $25 — access from 9 A.M. to 6 P.M.
- Monthly Standard: $180 — 24-hour access to shared desks
- Monthly Pro: $320 — a dedicated desk plus 10 hours of meeting-room use

All members enjoy free coffee and printing. Sign up before April 30 and receive your first week free. Visit www.greenleafspace.com or call (02) 555-0182 to book a tour.`}],
    questions:[
      {q:"What is being advertised?", type:"主旨題",
       options:["A coffee shop","A shared workspace","An internet provider","A real estate agency"],
       answer:1,
       explain:"Co-working space 就是共享辦公空間；免費咖啡、網路只是附加服務，不是主打（排除 A、C）。",
       evidence:"GreenLeaf offers flexible desks, private meeting rooms"},
      {q:"Which membership includes a dedicated desk?", type:"細節題",
       options:["Day Pass","Monthly Standard","Monthly Pro","All memberships"],
       answer:2,
       explain:"三個方案逐條比對，只有 Pro 方案寫 a dedicated desk（專屬座位）。",
       evidence:"Monthly Pro: $320 — a dedicated desk"},
      {q:"How can someone receive a free first week?", type:"細節題",
       options:["By paying $320","By signing up before April 30","By buying a day pass","By calling to complain"],
       answer:1,
       explain:"優惠條件寫得很清楚：4/30 前報名送第一週。",
       evidence:"Sign up before April 30 and receive your first week free."}
    ]
  },

  {
    id:"r4", genre:"簡訊對話", label:"單篇",
    passages:[{title:"", text:
`Daniel Cho (10:12 A.M.): Hi Mei, are the samples from the printer ready? The client meeting got moved up to 2 P.M.
Mei Lin (10:14 A.M.): They're being finished now. I can pick them up by noon.
Daniel Cho (10:15 A.M.): That cuts it close. Could you ask them to deliver instead?
Mei Lin (10:17 A.M.): Good idea. I'll call them right away.
Daniel Cho (10:18 A.M.): Thanks. Let me know if there's an extra charge.`}],
    questions:[
      {q:"Why has the schedule changed?", type:"細節題",
       options:["The printer is running late","The client meeting was moved earlier","Mei Lin is unavailable at noon","There was a delivery problem"],
       answer:1,
       explain:"moved up = 提前。客戶會議提前到下午兩點，所以時間變緊。",
       evidence:"The client meeting got moved up to 2 P.M."},
      {q:"At 10:14 A.M., what does Mei Lin most likely mean when she writes, \"They're being finished now\"?", type:"意圖題",
       options:["The samples have already been delivered","The samples are not quite ready yet","She has cancelled the print order","The meeting is over"],
       answer:1,
       explain:"意圖題要看上下文。「正在完成中」代表樣品還沒好、仍在製作，所以她才說中午才能取。(A) 尚未送達；(C)(D) 與對話不符。",
       evidence:"They're being finished now."}
    ]
  },

  {
    id:"r5", genre:"報導 / 文章", label:"單篇",
    passages:[{title:"", text:
`Local Bakery Expands to Second Location

RIVERSIDE — Sweet Corner Bakery, a popular family-owned shop known for its sourdough bread, will open a second location on Maple Street next month. Owner Tomas Reyes said the decision came after years of steady growth and frequent requests from customers on the east side of town.

The new branch will offer the same menu as the original, along with a small seating area for customers who wish to enjoy their purchases on site. Reyes plans to hire eight new employees, most of whom will be trained by current staff. "We want to keep the same quality and friendly service our customers expect," he said.

The original location on Oak Avenue will remain open and continue its regular hours.`}],
    questions:[
      {q:"What is the article mainly about?", type:"主旨題",
       options:["A bakery closing down","A bakery opening a new branch","A new bread recipe","A change in a bakery's hours"],
       answer:1,
       explain:"主旨題看標題與首句：麵包店下個月要開第二家分店。",
       evidence:"will open a second location on Maple Street next month"},
      {q:"Why did the owner decide to expand?", type:"細節題",
       options:["Because rent increased on Oak Avenue","Because of steady growth and customer requests","Because a competitor closed","Because he wanted to change the menu"],
       answer:1,
       explain:"原因就在第一段末：穩定成長加上顧客頻繁要求。",
       evidence:"after years of steady growth and frequent requests from customers"},
      {q:"What is indicated about the original location?", type:"推論題",
       options:["It will close after the new branch opens","It will move to Maple Street","It will stay open with its usual hours","It will offer a new menu"],
       answer:2,
       explain:"最後一段直接說舊店照常營業。(A) 是常見陷阱——「開分店」不等於「關舊店」。",
       evidence:"The original location on Oak Avenue will remain open and continue its regular hours."}
    ]
  },

  {
    id:"r6", genre:"雙篇：郵件往來", label:"雙篇",
    passages:[
      {title:"郵件一（詢問）", text:
`To: reservations@harbourviewhotel.com
From: p.andrews@mailworks.com
Subject: Conference Booking
Date: September 3

Hello,

I am organizing a two-day training event for my company and am interested in your hotel's conference facilities. We expect about 40 participants on October 15 and 16. We would need a meeting room with a projector, and we would like to arrange lunch for both days.

Could you please let me know the room options and whether catering is available? We would also appreciate information on discounted room rates for out-of-town attendees who need to stay overnight.

Thank you,
Paula Andrews`},
      {title:"郵件二（回覆）", text:
`To: p.andrews@mailworks.com
From: reservations@harbourviewhotel.com
Subject: RE: Conference Booking
Date: September 4

Dear Ms. Andrews,

Thank you for your interest in Harbour View Hotel. For a group of your size, our Seabreeze Room would be ideal; it seats up to 50 and includes a projector and screen at no extra cost. The room rents for $400 per day.

Our catering team can provide a buffet lunch at $18 per person. Regarding accommodation, we offer a 15% discount on standard rooms for conference guests. To confirm your booking, please reply by September 20, as October is a busy month.

Best regards,
David Lam
Reservations Manager`}
    ],
    questions:[
      {q:"What does Ms. Andrews ask about in her email?", type:"細節題（第一篇）",
       options:["Wedding services","Conference facilities and catering","A job opening","Airport transportation"],
       answer:1,
       explain:"第一封信需求：會議設施與餐飲（是否提供 catering）。",
       evidence:"interested in your hotel's conference facilities"},
      {q:"Which room does Mr. Lam recommend?", type:"細節題（第二篇）",
       options:["The Harbour Room","The Garden Room","The Seabreeze Room","The Maple Room"],
       answer:2,
       explain:"回信推薦 Seabreeze Room。",
       evidence:"our Seabreeze Room would be ideal"},
      {q:"The Seabreeze Room is suitable for Ms. Andrews's group because —", type:"跨篇對照題",
       options:["it offers free breakfast","it can seat more than 40 people","it is the cheapest option","it is available only in October"],
       answer:1,
       explain:"跨篇題：第一封說「約 40 人」，第二封說 Seabreeze「可容納 50 人」，50 > 40 所以夠坐。這種題一定要兩篇一起看。",
       evidence:"it seats up to 50"},
      {q:"What is suggested about booking in October?", type:"推論題（第二篇）",
       options:["It is cheaper than other months","Rooms may be hard to get","The hotel is closed","No catering is available"],
       answer:1,
       explain:"由「October is a busy month」加上要求 9/20 前回覆，可推論十月房間搶手、要早訂。",
       evidence:"please reply by September 20, as October is a busy month"},
      {q:"If 40 people attend lunch on both days, how much will lunch cost in total?", type:"跨篇計算題",
       options:["$720","$1,440","$400","$360"],
       answer:1,
       explain:"要結合三處資訊：人數 40（第一篇）× 每人 $18（第二篇）× 兩天（第一篇 two-day）＝ $1,440。多益雙篇很愛考這種綜合計算。",
       evidence:"buffet lunch at $18 per person"}
    ]
  }
];
