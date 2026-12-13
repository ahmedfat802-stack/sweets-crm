/* دفتر الطلبات — app logic. Data lives in Supabase (see supabase/schema.sql). */
"use strict";
{
/* ================= i18n ================= */
const L={
app:["دفتر الطلبات","Order Book"],sub:["حلويات وسابليه","Desserts & sablés"],tDash:["الرئيسية","Home"],tTeam:["فريق العمل","Team"],tTrash:["سلة المحذوفات","Trash"],kgU:["كيلو","1 kg"],halfKg:["نص كيلو","½ kg"],halfNote:["نص الكيلو = نص سعر الكيلو + 25 ج.م","Half kilo = half the kilo price + 25 EGP"],eHalf:["نص الكيلو بيتحسب بالعدد: اكتب 1 أو 2 أو 3…","Half kilos are counted in boxes: enter 1, 2, 3…"],xTitle:["عايز تصدّر إيه؟","What do you want to export?"],xCust:["العملاء بس","Customers only"],xOrd:["الطلبات بس","Orders only"],xBoth:["الطلبات والعملاء","Orders and customers"],xBothSub:["ملف واحد فيه شيتين","One file with two sheets"],xCustUnit:["عميل","customers"],xFiltered:["حسب الفلتر الحالي","as currently filtered"],ddPick:["تاريخ التسليم","Delivery date"],afterTom:["بعد بكرة","In 2 days"],trashHint:["الطلبات المحذوفة بتفضل هنا لحد ما تمسحها نهائي. ما بتتحسبش في الإيرادات ولا التقارير.","Deleted orders stay here until you delete them for good. They don't count in revenue or reports."],
emptyTrash:["السلة فاضية","Trash is empty"],restore:["استرجاع","Restore"],delForever:["حذف نهائي","Delete for good"],deletedOn:["اتحذف","Deleted"],
delOrderSoft:["الطلب {id} للعميل {n} هيتنقل لسلة المحذوفات، وتقدر ترجّعه في أي وقت.","Order {id} for {n} will move to the trash. You can restore it any time."],
delForeverQ:["الطلب {id} هيتمسح نهائي ومش هيترجع تاني.","Order {id} will be deleted for good and can't be restored."],
movedTrash:["اتنقل لسلة المحذوفات","Moved to trash"],restored:["الطلب {id} رجع","Order {id} restored"],undo:["تراجع","Undo"],
lgTab:["دخول","Sign in"],suTab:["حساب جديد","New account"],password:["كلمة السر","Password"],password2:["تأكيد كلمة السر","Confirm password"],signup:["إنشاء الحساب","Create account"],
suSub:["بعد التسجيل، المالك لازم يوافق على حسابك قبل ما تقدر تدخل.","After you sign up, the owner must approve your account before you can get in."],
forgot:["نسيت كلمة السر؟ اطلب من المالك يغيّرها لك.","Forgot your password? Ask the owner to reset it."],
ePass:["كلمة السر لازم تكون 8 حروف أو أرقام على الأقل.","Password must be at least 8 characters."],ePass2:["كلمتين السر مش زي بعض.","Passwords don't match."],
eCreds:["رقم التليفون أو كلمة السر غلط.","Wrong phone number or password."],eExists:["الرقم ده متسجل قبل كده. جرّب تسجّل دخول.","This number is already registered. Try signing in."],eNet:["مفيش اتصال بالسيرفر. اتأكد من النت وجرّب تاني.","Can't reach the server. Check your connection and try again."],eRate:["محاولات كتير. استنى دقيقة وجرّب تاني.","Too many attempts. Wait a minute and try again."],
pendT:["طلبك اتبعت للمالك","Your request was sent to the owner"],pendS:["أول ما المالك يوافق على حسابك هتقدر تدخل. الصفحة دي هتتحدّث لوحدها.","As soon as the owner approves your account you'll get in. This page refreshes by itself."],
rejT:["الحساب ده موقوف","This account is disabled"],rejS:["كلّم مالك المحل لو محتاج ترجع.","Contact the shop owner if you need access again."],refresh:["تحديث","Refresh"],
setupT:["التطبيق محتاج إعداد","The app needs setting up"],setupS:["حط رابط ومفتاح Supabase في ملف config.js. الخطوات في ملف README.","Put your Supabase URL and key in config.js. Steps are in README."],
pendReq:["طلبات انضمام","Join requests"],noPend:["مفيش طلبات جديدة","No new requests"],members:["الأعضاء","Members"],approve:["موافقة","Approve"],reject:["رفض","Decline"],suspend:["إيقاف","Disable"],reactivate:["تفعيل","Enable"],
role_owner:["مالك","Owner"],role_staff:["موظف","Staff"],st_pending:["مستني موافقة","Pending"],st_rejected:["موقوف","Disabled"],you:["(إنت)","(you)"],teamHint:["المالك بيشوف كل حاجة. الموظف بيسجّل ويتابع الطلبات والعملاء بس، من غير التكاليف والأرباح والمصروفات.","Owners see everything. Staff register and follow orders and customers only — no costs, profit or expenses."],
approved:["تم تفعيل {n}","{n} is now active"],roleSaved:["تم تحديث الصلاحية","Role updated"],lgTitle:["أهلاً بيك في دفتر الطلبات","Welcome to the Order Book"],lgSub:["سجّل دخولك عشان كل طلب يتسجّل باسمك.","Sign in so every order is recorded under your name."],fname:["الاسم الأول","First name"],lname:["الاسم الأخير","Last name"],remember:["افتكرني على الجهاز ده","Remember me on this device"],login:["دخول","Sign in"],logout:["تسجيل خروج","Sign out"],continueAs:["كمّل باسم","Continue as"],orNew:["أو سجّل باسم تاني","or sign in as someone else"],welcome:["أهلاً يا {n}!","Welcome, {n}!"],eLogin:["اكتب الاسم الأول والأخير.","Enter your first and last name."],eLgPhone:["اكتب رقم موبايل مصري صحيح (مثال: 01012345678).","Enter a valid Egyptian mobile number (e.g. 01012345678)."],team:["فريق العمل","Team"],teamSub:["الطلبات اللي سجّلها كل واحد في الفترة المختارة","Orders each person registered in the selected period"],noStaff:["غير معروف","Unknown"],by:["بواسطة","by"],pickProd:["اختار منتج…","Choose a product…"],otherProd:["منتج آخر (اكتب الاسم)","Other (type the name)"],tRep:["التقارير","Reports"],thisMonth:["الشهر ده","This month"],fullRep:["التقارير الكاملة","Full reports"],helloM:["صباح الخير","Good morning"],helloA:["أهلاً بيك","Hello"],helloE:["مساء الخير","Good evening"],tOrders:["الطلبات","Orders"],tCust:["العملاء","Customers"],tExp:["المصروفات","Expenses"],tProd:["المنتجات","Products"],more:["المزيد","More"],langSw:["English","العربية"],
newOrder:["طلب جديد","New order"],editOrder:["تعديل الطلب","Edit order"],dashTitle:["المبيعات","Sales"],to:["إلى","to"],
today:["اليوم","Today"],week:["هذا الأسبوع","This week"],month:["هذا الشهر","This month"],all:["الكل","All time"],custom:["فترة مخصصة","Custom"],
revenue:["الإيرادات","Revenue"],orders:["عدد الطلبات","Orders"],costs:["تكلفة المنتجات","Product costs"],netProfit:["صافي الربح","Net profit"],aov:["متوسط قيمة الطلب","Avg. order value"],expenses:["المصروفات","Expenses"],margin:["هامش الربح","Profit margin"],afterExp:["بعد المصروفات","after expenses"],ofRev:["من الإيرادات","of revenue"],entries:["بند","entries"],
trend:["الإيرادات وصافي الربح","Revenue and net profit"],where:["أين تذهب الإيرادات","Where revenue goes"],whereSub:["تكلفة المنتجات والمصروفات وما يتبقى لك","Product costs, expenses and what you keep"],top:["الأكثر مبيعًا","Best sellers"],
upcoming:["التسليمات القادمة","Upcoming deliveries"],dueT:["فلوس لسه ما اتحصلتش","Money still to collect"],seeAll:["عرض الكل","See all"],
agToday:["تسليمات النهاردة","Deliveries today"],agTom:["تسليمات بكرة","Deliveries tomorrow"],agLate:["متأخرة","Overdue"],agDue:["متبقي تحصيله","To collect"],agOrders:["طلب","orders"],
late:["متأخر","Overdue"],tomorrow:["بكرة","Tomorrow"],halfLine:["نص كيلو: سعر {p} · تكلفة {c} · ربح {m}","Half kilo: price {p} · cost {c} · profit {m}"],halfRule:["سعر النص كيلو = نص سعر الكيلو + 25 ج.م، وتكلفته = نص تكلفة الكيلو + 20 ج.م. بيتحسبوا لوحدهم.","Half-kilo price = half the kilo price + 25 EGP; its cost = half the kilo cost + 20 EGP. Worked out automatically."],yest:["امبارح","Yesterday"],lmonth:["الشهر اللي فات","Last month"],showAll:["اعرض كل الفترات","Show all dates"],noInPeriod:["مفيش حاجة في الفترة دي","Nothing in this period"],noInPeriodSub:["غيّر التاريخ من فوق أو اعرض كل الفترات.","Change the dates above or show all dates."],yesterday:["امبارح","Yesterday"],eDates:["تاريخ التسليم لازم يكون في يوم الطلب أو بعده","The delivery date must be on or after the order date"],todayW:["النهاردة","Today"],noUp:["مفيش تسليمات قريبة","No upcoming deliveries"],noDue:["كل الفلوس اتحصلت","Everything is collected"],
custAn:["تحليل العملاء","Customer insights"],newRet:["جدد ومتكررين","New vs returning"],newRetSub:["في الفترة المختارة","In the selected period"],topCust:["أكثر العملاء شراءً","Top customers"],bySrc:["العملاء جايين منين","Where customers come from"],bySrcSub:["الإيرادات حسب مصدر الطلب","Revenue by order source"],byArea:["الطلبات حسب المنطقة","Orders by area"],
newC:["عملاء جدد","New customers"],retC:["عملاء متكررين","Returning customers"],ofRevShort:["من الإيرادات","of revenue"],noArea:["بدون منطقة","No area"],
searchPh:["ابحث بالاسم أو التليفون أو رقم الطلب","Search by name, phone or order ID"],cSearchPh:["ابحث بالاسم أو التليفون أو المنطقة","Search by name, phone or area"],
sDateD:["الأحدث أولًا","Newest first"],sDateA:["الأقدم أولًا","Oldest first"],sDel:["التسليم الأقرب","Soonest delivery"],sRevD:["الأعلى إيرادًا","Highest revenue"],sRevA:["الأقل إيرادًا","Lowest revenue"],sProD:["الأعلى ربحًا","Highest profit"],sProA:["الأقل ربحًا","Lowest profit"],
csSpent:["الأعلى إنفاقًا","Top spenders"],csRecent:["آخر طلب أحدث","Most recent"],csCount:["الأكثر طلبات","Most orders"],csAway:["الأطول غيابًا","Longest away"],
cAll:["الكل","All"],cNew:["جدد (طلب واحد)","New (1 order)"],cRet:["متكررين","Returning"],cAway:["ما طلبوش من {n} يوم","No order in {n} days"],
fActive:["النشطة","Active"],fDue:["عليه فلوس","Unpaid"],
oid:["رقم الطلب","Order ID"],cust:["اسم العميل","Customer name"],custS:["العميل","Customer"],phone:["رقم التليفون","Phone"],addr:["العنوان","Address"],area:["المنطقة","Area"],source:["مصدر الطلب","Source"],
details:["المنتجات","Products"],products:["المنتجات","Products"],total:["الإجمالي","Total"],costS:["التكلفة","Cost"],cost:["التكلفة (ج.م)","Cost (EGP)"],subtotal:["سعر المنتجات (ج.م)","Products price (EGP)"],discount:["خصم (ج.م)","Discount (EGP)"],fee:["مصاريف التوصيل (ج.م)","Delivery fee (EGP)"],
date:["التاريخ","Date"],odate:["تاريخ الطلب","Order date"],ddate:["ميعاد التسليم","Delivery date"],statusT:["الحالة","Status"],payT:["الدفع","Payment"],paidAmt:["المدفوع (ج.م)","Paid (EGP)"],method:["طريقة الدفع","Method"],notes:["ملاحظات الطلب","Order notes"],cNotes:["ملاحظات عن العميل","Customer notes"],remaining:["المتبقي","Remaining"],
tapHint:["اضغط على المنتج لإضافته","Tap a product to add it"],addOther:["منتج آخر","Other product"],moreDet:["تفاصيل إضافية (خصم، توصيل، منطقة، ملاحظات…)","More details (discount, delivery, area, notes…)"],
st_new:["جديد","New"],st_prep:["بيتجهز","Preparing"],st_out:["خرج للتوصيل","Out for delivery"],st_done:["اتسلّم","Delivered"],st_cancel:["اتلغى","Cancelled"],
pay_unpaid:["لسه","Unpaid"],pay_deposit:["عربون","Deposit"],pay_paid:["مدفوع","Paid"],
pm_cash:["كاش","Cash"],pm_instapay:["إنستاباي","InstaPay"],pm_vfcash:["فودافون كاش","Vodafone Cash"],pm_bank:["تحويل بنكي","Bank transfer"],pm_other:["أخرى","Other"],
src_:["—","—"],src_instagram:["إنستجرام","Instagram"],src_facebook:["فيسبوك","Facebook"],src_whatsapp:["واتساب","WhatsApp"],src_tiktok:["تيك توك","TikTok"],src_referral:["ترشيح من عميل","Referral"],src_walkin:["من المحل","Walk-in"],src_other:["أخرى","Other"],src_none:["غير محدد","Not set"],
actions:["إجراءات","Actions"],save:["حفظ","Save"],saveOrder:["حفظ الطلب","Save order"],edit:["تعديل","Edit"],delete:["حذف","Delete"],view:["عرض","View"],cancel:["إلغاء","Cancel"],sure:["تأكيد الحذف","Delete this?"],yesDel:["نعم، احذف","Yes, delete"],saveNotes:["حفظ الملاحظات","Save notes"],
delOrder:["سيتم حذف الطلب {id} للعميل {n} نهائيًا. لا يمكن التراجع.","Order {id} for {n} will be permanently deleted. This can't be undone."],delExp:["سيتم حذف المصروف \"{n}\" نهائيًا.","The expense \"{n}\" will be permanently deleted."],
addExp:["إضافة مصروف","Add expense"],expHint:["إيجار، تغليف، توصيل، إعلانات… كل ما ليس تكلفة طلب بعينه.","Rent, packaging, delivery, ads… anything that isn't the cost of a specific order."],expDesc:["البيان","Description"],amount:["المبلغ (ج.م)","Amount (EGP)"],
prodHint:["الأسعار والتكلفة لكل كيلو. تُملأ تلقائيًا عند تسجيل الطلب.","Price and cost per kilo. Filled in automatically when you register an order."],saveProds:["حفظ الأسعار","Save prices"],pName:["المنتج","Product"],pPrice:["سعر الكيلو","Price / kg"],pCost:["تكلفة الكيلو","Cost / kg"],pMargin:["الربح/كيلو","Profit / kg"],prodSaved:["تم حفظ الأسعار","Prices saved"],eProd:["لكل منتج اسم وسعر أكبر من صفر وتكلفة صفر أو أكثر.","Each product needs a name, a price above zero and a cost of zero or more."],noProds:["لا توجد منتجات بعد","No products yet"],addProd:["إضافة منتج","Add product"],
kg:["كجم","kg"],qty:["الكمية (كجم)","Qty (kg)"],prodPh:["اسم المنتج","Product name"],unknownP:["منتج غير مسعّر — اكتب السعر في التفاصيل الإضافية","Not in price list — enter the price under More details"],
eReq:["اسم العميل والعنوان ومنتج واحد على الأقل مطلوبة.","Customer name, address and at least one product are required."],eNum:["راجع الأرقام: السعر أكبر من صفر، والخصم والتوصيل والتكلفة صفر أو أكثر، والخصم أقل من السعر.","Check the numbers: price above zero; discount, delivery and cost zero or more; discount below the price."],eQty:["الكمية يجب أن تكون رقمًا أكبر من صفر (مثال: 0.5 كيلو).","Quantity must be above zero (e.g. 0.5 kg)."],ePhone:["رقم التليفون غير صحيح. اكتب الأرقام فقط (مثال: 01012345678).","Invalid phone number. Digits only (e.g. 01012345678)."],ePaid:["المبلغ المدفوع لازم يكون أكبر من صفر وأقل من الإجمالي.","The paid amount must be above zero and below the total."],eExp:["أدخل البيان ومبلغًا أكبر من صفر.","Enter a description and an amount above zero."],
saved:["تم حفظ الطلب {id}","Order {id} saved"],updated:["تم تحديث الطلب {id}","Order {id} updated"],deleted:["تم الحذف","Deleted"],expSaved:["تم حفظ المصروف","Expense saved"],stSaved:["الحالة: {s}","Status: {s}"],notesSaved:["تم حفظ ملاحظات العميل","Customer notes saved"],
noOrders:["لا توجد طلبات بعد","No orders yet"],noOrdersSub:["سجّل أول طلب في أقل من 30 ثانية.","Register your first order in under 30 seconds."],noMatch:["لا توجد نتائج","No results"],noMatchSub:["جرّب اسمًا آخر أو غيّر الفلتر.","Try another name or change the filter."],noExp:["لا توجد مصروفات في هذه الفترة","No expenses in this period"],noData:["لا توجد بيانات في هذه الفترة","No data in this period"],noCust:["لا يوجد عملاء بعد","No customers yet"],noCustSub:["العملاء بيتضافوا تلقائيًا مع أول طلب لكل عميل.","Customers are added automatically with their first order."],
shown:["المعروض","Shown"],sumRev:["الإيرادات","Revenue"],sumPro:["الربح","Profit"],sumDue:["متبقي","To collect"],
ordersN:["طلبات","orders"],spent:["إجمالي المشتريات","Total spent"],avgO:["متوسط الطلب","Avg. order"],lastO:["آخر طلب","Last order"],firstO:["أول طلب","First order"],fav:["المنتج المفضل","Favourite product"],daysAgo:["من {n} يوم","{n} days ago"],todayAgo:["النهاردة","today"],
retHint:["عميل متكرر · {n} طلبات · آخر طلب {d}","Returning customer · {n} orders · last {d}"],
createdBy:["سجّله","Registered by"],updatedBy:["آخر تعديل","Last edited by"],someone:["مستخدم","A user"],
waT:["رسالة واتساب","WhatsApp message"],waConfirm:["تأكيد الطلب","Confirm order"],waReady:["الطلب جاهز","Order ready"],waOut:["خرج للتوصيل","Out for delivery"],waRemind:["تذكير بالدفع","Payment reminder"],waThanks:["شكر بعد التسليم","Thank-you"],waBack:["وحشتنا","We miss you"],call:["اتصال","Call"],
export:["تصدير Excel","Export Excel"],exported:["تم تجهيز الملف","File ready"],expFail:["تعذّر تصدير الملف","Couldn't export the file"],
loading:["جارٍ التحميل…","Loading…"],synced:["محفوظ في قاعدة البيانات","Saved to database"],syncBad:["في مشكلة في الاتصال","Connection problem"],slow:["تعذّر الوصول إلى قاعدة البيانات بعد. ستظهر البيانات فور الاتصال.","Can't reach the database yet. Data will appear once connected."],
offline:["التخزين غير متاح في هذا العرض (افتح الصفحة وأنت مسجل الدخول). ما تضيفه الآن لن يُحفظ.","Storage isn't available in this view (open the page signed in). Anything added now won't be saved."],noWrite:["ليست لديك صلاحية الحفظ. اطلب من المالك صلاحية محرر.","You don't have permission to save. Ask the owner for Editor access."],writeFail:["تعذّر الحفظ. حاول مرة أخرى.","Couldn't save. Please try again."],full:["امتلأت قاعدة البيانات. احذف بعض السجلات القديمة.","The database is full. Delete some old records."],
cur:["ج.م","EGP"],kbd:["اختصار: N لطلب جديد","Shortcut: N for a new order"],
msgConfirm:["أهلاً {n}،\nبنأكد طلبك رقم {id}:\n{items}\nالإجمالي: {total}{dep}\nميعاد التسليم: {d}\nشكرًا لطلبك!","Hi {n},\nConfirming your order {id}:\n{items}\nTotal: {total}{dep}\nDelivery: {d}\nThank you!"],
msgReady:["أهلاً {n}، طلبك رقم {id} جاهز.{due}","Hi {n}, your order {id} is ready.{due}"],msgOut:["أهلاً {n}، طلبك رقم {id} خرج للتوصيل وهيوصلك قريب.{due}","Hi {n}, your order {id} is out for delivery.{due}"],
msgRemind:["أهلاً {n}، تذكير بسيط: متبقي {due} من طلب رقم {id}. شكرًا ليك!","Hi {n}, a quick reminder: {due} is still due on order {id}. Thank you!"],msgThanks:["أهلاً {n}، شكرًا إنك اخترتنا! نتمنى الطلب يكون عجبك، ويسعدنا نسمع رأيك.","Hi {n}, thank you for choosing us! We hope you enjoyed your order and we'd love your feedback."],
msgBack:["أهلاً {n}، وحشتنا! لو حابب تطلب {fav} تاني إحنا جاهزين.","Hi {n}, we miss you! If you'd like {fav} again, we're ready."],msgDue:["\nالمطلوب تحصيله: {v}","\nAmount due: {v}"],msgDep:["\nمدفوع: {p} — المتبقي: {r}","\nPaid: {p} — remaining: {r}"],ourSweets:["حلوياتنا","our sweets"]
};
let lang="ar";try{lang=localStorage.getItem("crm-lang")||"ar"}catch(e){}
const t=(k,v)=>{let s=L[k]?L[k][lang==="ar"?0:1]:k;if(v)for(const x in v)s=s.split("{"+x+"}").join(v[x]);return s};

/* ================= helpers ================= */
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pad=n=>String(n).padStart(2,"0");
const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const today=()=>ymd(new Date());
const pd=s=>{const[a,b,c]=String(s).split("-").map(Number);return new Date(a,(b||1)-1,c||1)};
const addD=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return ymd(d)};
const dayDiff=(a,b)=>Math.round((pd(b)-pd(a))/864e5);
const loc=()=>lang==="ar"?"ar-EG-u-nu-latn":"en-GB";
const nf=()=>new Intl.NumberFormat(lang==="ar"?"ar-EG-u-nu-latn":"en-EG",{maximumFractionDigits:2});
const r2=v=>Math.round((+v||0)*100)/100;
const money=v=>nf().format(r2(v))+" "+t("cur");
const fdate=s=>s?pd(s).toLocaleDateString(loc(),{day:"numeric",month:"short",year:"numeric"}):"";
const sdate=s=>s?pd(s).toLocaleDateString(loc(),{weekday:"short",day:"numeric",month:"short"}):"";
const toLat=s=>String(s||"").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[۰-۹]/g,d=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d));
const digits=s=>toLat(s).replace(/\D/g,"");
const norm=s=>String(s||"").trim().toLowerCase().replace(/\s+/g," ");
const hash=s=>{let h=5381;for(const c of s)h=((h*33)^c.codePointAt(0))>>>0;return h.toString(36)};
const STATUS=["new","prep","out","done","cancel"],ACTIVE=["new","prep","out"],PAY=["unpaid","deposit","paid"],METHODS=["cash","instapay","vfcash","bank","other"],SOURCES=["instagram","facebook","whatsapp","tiktok","referral","walkin","other"];
const ost=o=>STATUS.includes(o.status)?o.status:"new";
const opay=o=>PAY.includes(o.pay)?o.pay:"unpaid";
const live=o=>ost(o)!=="cancel";
const paidAmt=o=>opay(o)==="paid"?(+o.price||0):opay(o)==="deposit"?Math.min(+o.paid||0,+o.price||0):0;
const due=o=>live(o)?Math.max(0,(+o.price||0)-paidAmt(o)):0;
const profit=o=>(+o.price||0)-(+o.cost||0);
const ddate=o=>o.deliveryDate||o.date||"";
/* Half-kilo boxes: qty counts boxes; price = half the kilo price + HALF_FEE; cost = half the kilo cost + HALF_COST. */
const HALF_FEE=25,HALF_COST=20;
const isHalf=i=>i&&i.unit==="half";
const kgOf=i=>(+i.qty||0)*(isHalf(i)?0.5:1);
const unitPriceOf=(c,half)=>half?r2(c.price/2+HALF_FEE):+c.price;
const unitCostOf=(c,half)=>half?r2(c.cost/2+HALF_COST):+c.cost;
const qtyLabel=i=>isHalf(i)?`${nf().format(i.qty)} × ${t("halfKg")}`:`${nf().format(i.qty)} ${t("kg")}`;
const itemsText=o=>(o.items||[]).map(i=>isHalf(i)?`${i.name} ×${nf().format(i.qty)} (${t("halfKg")})`:`${i.name} ×${nf().format(i.qty)}`).join(lang==="ar"?"، ":", ");
const isMob=()=>matchMedia("(max-width:760px)").matches;
const ICO={v:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',e:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',d:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',w:'<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>'};

/* ================= state ================= */
let sb=null,me=null,profiles={},IS_OWNER=false;
let orders=[],trash=[],expenses=[],catalog=[],custDocs={},orderCosts={},CUST=new Map(),loadedO=false,loadedE=false,loadedC=false;
let costManual={};/* order id -> cost typed by hand */
let view="dash",autoS=true,autoC=true,editing=null,viewing=null,viewingCust=null,confirmFn=null,payState="unpaid";
const G={k:"month"};const ranges={d:G,o:G,e:G};/* one shared date filter */
const PERIODS=["today","yest","week","month","lmonth","all","custom"];
let q="",sort="date-desc",sFilter="all",cq="",csort="spent",cFilter="all",awayDays=60;

function rangeOf(r){
 const n=new Date();
 if(r.k==="today")return[today(),today()];
 if(r.k==="yest"){const y=addD(today(),-1);return[y,y]}
 if(r.k==="lmonth")return[ymd(new Date(n.getFullYear(),n.getMonth()-1,1)),ymd(new Date(n.getFullYear(),n.getMonth(),0))];
 if(r.k==="week"){const s=new Date(n);s.setDate(s.getDate()-((s.getDay()+1)%7));return[ymd(s),addD(ymd(s),6)]}
 if(r.k==="month")return[ymd(new Date(n.getFullYear(),n.getMonth(),1)),ymd(new Date(n.getFullYear(),n.getMonth()+1,0))];
 if(r.k==="custom")return[r.from||"0000-01-01",r.to||"9999-12-31"];
 return["0000-01-01","9999-12-31"];
}
const inR=(d,[a,b])=>!!d&&d>=a&&d<=b;

/* ================= customers index ================= */
function buildCustomers(){
 const byName=new Map(),m=new Map();
 const sorted=[...orders].sort((a,b)=>(a.date||"").localeCompare(b.date||"")||(a.num||0)-(b.num||0));
 sorted.forEach(o=>{const d=digits(o.phone);if(d.length>=7)byName.set(norm(o.customer),"p"+d)});
 sorted.forEach(o=>{
  const d=digits(o.phone),k=d.length>=7?"p"+d:(byName.get(norm(o.customer))||"n"+hash(norm(o.customer)));o._k=k;
  let c=m.get(k);if(!c){c={key:k,orders:[],count:0,spent:0,profit:0,first:"",last:"",prods:new Map()};m.set(k,c)}
  c.orders.push(o);c.name=o.customer;if(o.phone)c.phone=o.phone;if(o.address)c.address=o.address;if(o.area)c.area=o.area;if(o.source)c.src=o.source;
  if(live(o)){c.count++;c.spent+=+o.price||0;c.profit+=profit(o);if(!c.first)c.first=o.date;c.last=o.date;(o.items||[]).forEach(i=>c.prods.set(i.name,(c.prods.get(i.name)||0)+kgOf(i)))}
 });
 m.forEach(c=>{const doc=custDocs[c.key]||{};c.notes=doc.notes||"";c.source=doc.source||c.src||"";c.fav=[...c.prods].sort((a,b)=>b[1]-a[1])[0]?.[0]||"";c.away=c.last?dayDiff(c.last,today()):null});
 CUST=m;
}
const custOf=o=>CUST.get(o._k);

/* ================= WhatsApp ================= */
function waNum(p){let d=digits(p);if(!d)return"";if(d.startsWith("00"))d=d.slice(2);else if(d.length===11&&d.startsWith("0"))d="20"+d.slice(1);else if(d.length===10&&d.startsWith("1"))d="20"+d;return d}
const waLink=(phone,msg)=>{const n=waNum(phone);return n?`https://wa.me/${n}?text=${encodeURIComponent(msg)}`:""};
function waMsg(kind,o){
 const n=(o.customer||"").split(" ")[0],dueV=due(o),dueTxt=dueV>0?t("msgDue",{v:money(dueV)}):"";
 if(kind==="confirm"){const items=(o.items||[]).map(i=>`- ${i.name}: ${qtyLabel(i)}`).join("\n");const dep=opay(o)==="deposit"?t("msgDep",{p:money(paidAmt(o)),r:money(dueV)}):"";return t("msgConfirm",{n,id:o.id,items,total:money(o.price),dep,d:fdate(ddate(o))})}
 if(kind==="ready")return t("msgReady",{n,id:o.id,due:dueTxt});
 if(kind==="out")return t("msgOut",{n,id:o.id,due:dueTxt});
 if(kind==="remind")return t("msgRemind",{n,id:o.id,due:money(dueV)});
 return t("msgThanks",{n});
}
const autoKind=o=>{const s=ost(o);if(s==="new"||s==="prep")return"confirm";if(s==="out")return"out";return due(o)>0?"remind":"thanks"};

/* ================= i18n apply ================= */
function applyLang(){
 const ar=lang==="ar";document.documentElement.lang=lang;document.documentElement.dir=ar?"rtl":"ltr";
 document.querySelectorAll("[data-i]").forEach(e=>e.textContent=t(e.dataset.i));
 document.querySelectorAll("[data-ph]").forEach(e=>e.placeholder=t(e.dataset.ph));
 document.querySelectorAll(".top [data-lang]").forEach(b=>b.textContent=t("langSw"));document.title=t("app");
 $("#sort").innerHTML=["date-desc","date-asc","del-asc","rev-desc","rev-asc","pro-desc","pro-asc"].map(v=>`<option value="${v}">${t({"date-desc":"sDateD","date-asc":"sDateA","del-asc":"sDel","rev-desc":"sRevD","rev-asc":"sRevA","pro-desc":"sProD","pro-asc":"sProA"}[v])}</option>`).join("");$("#sort").value=sort;
 $("#csort").innerHTML=[["spent","csSpent"],["recent","csRecent"],["count","csCount"],["away","csAway"]].map(([v,k])=>`<option value="${v}">${t(k)}</option>`).join("");$("#csort").value=csort;
 $("#fMethod").innerHTML=METHODS.map(m=>`<option value="${m}">${t("pm_"+m)}</option>`).join("");
 $("#fSrc").innerHTML=`<option value="">${t("src_none")}</option>`+SOURCES.map(s=>`<option value="${s}">${t("src_"+s)}</option>`).join("");

 paySeg();statSeg();dateSeg();delSeg();renderAuthTexts();gChips();sChips();cChips();quick();calcTotals();setSync();render();
}
document.addEventListener("click",e=>{if(!e.target.closest("[data-lang]"))return;lang=lang==="ar"?"en":"ar";try{localStorage.setItem("crm-lang",lang)}catch(x){}$("#dMore").close?.();applyLang()});

/* ================= chips ================= */
const perName=()=>G.k==="custom"?t("custom"):t(G.k==="month"?"thisMonth":G.k);
function gChips(){
 $("#gChips").innerHTML=PERIODS.map(k=>`<button type="button" data-g="${k}" aria-pressed="${G.k===k}">${esc(t(k))}</button>`).join("");$("#gLbl").textContent=t(G.k);
 $("#gRange").classList.toggle("on",G.k==="custom");$("#gFrom").value=G.from||"";$("#gTo").value=G.to||"";
 const[x,y]=rangeOf(G),f=d=>pd(d).toLocaleDateString(loc(),{day:"numeric",month:"short"});
 $("#gTxt").textContent=G.k==="all"||(G.k==="custom"&&!(G.from&&G.to))?"":x===y?f(x):`${f(x)} – ${f(y)}`;
}
function setG(k){G.k=k;if(k==="custom"&&!G.from){const[x,y]=rangeOf({k:"month"});G.from=x;G.to=y}gChips();render()}
const gOpen=on=>{$("#gPop").hidden=!on;$("#gBtn").setAttribute("aria-expanded",on)};
$("#gBtn").onclick=()=>gOpen($("#gPop").hidden);
$("#gChips").addEventListener("click",e=>{const b=e.target.closest("[data-g]");if(!b)return;setG(b.dataset.g);if(b.dataset.g==="custom")$("#gFrom").focus?.();else gOpen(false)});
document.addEventListener("click",e=>{if(!$("#gPop").hidden&&!e.composedPath().includes($("#gBar")))gOpen(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#gPop").hidden){gOpen(false);$("#gBtn").focus()}});
$("#gFrom").onchange=$("#gTo").onchange=()=>{G.from=$("#gFrom").value;G.to=$("#gTo").value;gChips();render()};
document.addEventListener("click",e=>{if(e.target.closest("[data-gall]"))setG("all")});
const allBtn=()=>G.k==="all"?"":`<div class="gall"><button class="btn ghost" data-gall>${esc(t("showAll"))}</button></div>`;
{const tp=document.querySelector(".top"),sz=()=>{const hh=tp?tp.offsetHeight:0;document.documentElement.style.setProperty("--topH",(hh<200?hh:0)+"px")};sz();try{new ResizeObserver(sz).observe(tp)}catch(e){addEventListener("resize",sz)}}
function sChips(){
 const GR=rangeOf(G),cnt=k=>orders.filter(o=>inR(o.date,GR)).filter(o=>k==="all"?true:k==="active"?ACTIVE.includes(ost(o)):k==="due"?due(o)>0:ost(o)===k).length;
 $("#sChips").innerHTML=["all","active",...STATUS,"due"].map(k=>`<button class="chip" data-s="${k}" aria-pressed="${sFilter===k}">${t(k==="all"?"cAll":k==="active"?"fActive":k==="due"?"fDue":"st_"+k)}<span class="c num">${cnt(k)}</span></button>`).join("");
}
$("#sChips").addEventListener("click",e=>{const b=e.target.closest("[data-s]");if(!b)return;sFilter=b.dataset.s;sChips();renderOrders()});
function cChips(){
 $("#cChips").innerHTML=[["all","cAll"],["new","cNew"],["ret","cRet"],["away","cAway"]].map(([k,l])=>`<button class="chip" data-c="${k}" aria-pressed="${cFilter===k}">${esc(t(l,{n:awayDays}))}</button>`).join("")+(cFilter==="away"?`<select class="chip" id="awaySel" aria-label="days">${[30,60,90,180].map(n=>`<option value="${n}" ${n===awayDays?"selected":""}>${n}</option>`).join("")}</select>`:"");
 const s=$("#awaySel");if(s)s.onchange=()=>{awayDays=+s.value;cChips();renderCust()};
}
$("#cChips").addEventListener("click",e=>{const b=e.target.closest("[data-c]");if(!b)return;cFilter=b.dataset.c;cChips();renderCust()});

/* ================= navigation ================= */
function go(v){view=v;document.querySelectorAll("[data-v]").forEach(b=>b.setAttribute("aria-current",b.dataset.v===v||(["exp","prod"].includes(v)&&b.hasAttribute("data-more")&&false)));
 document.querySelector("#bnav [data-more]").setAttribute("aria-current",["exp","prod","rep","team","trash"].includes(v));
 if(!IS_OWNER&&["rep","exp","prod","team","trash"].includes(v))v=view="dash";["dash","rep","orders","cust","exp","prod","team","trash"].forEach(x=>$("#v-"+x).hidden=x!==v);$("#gBar").hidden=["team","prod"].includes(v);if(v==="rep")requestAnimationFrame(drawTrend);
 try{history.replaceState(null,"","#"+v)}catch(e){}render();window.scrollTo({top:0})}
document.addEventListener("click",e=>{const b=e.target.closest("[data-v]");if(b)go(b.dataset.v)});
document.querySelector("#bnav [data-more]").onclick=()=>$("#dMore").showModal();
document.querySelectorAll("[data-mv]").forEach(b=>b.onclick=()=>{$("#dMore").close();go(b.dataset.mv)});
document.addEventListener("click",e=>{const g=e.target.closest("[data-goto]");if(!g)return;
 if(g.dataset.goto==="deliveries"){sFilter="active";sort="del-asc";$("#sort").value=sort}else if(g.dataset.goto==="due"){sFilter="due";sort="del-asc";$("#sort").value=sort}else if(g.dataset.goto==="late"){sFilter="active";sort="del-asc";$("#sort").value=sort}
 G.k="all";gChips();sChips();go("orders")});

/* ================= render ================= */
const emptyBox=(a,b,btn)=>`<div class="empty"><svg width="74" height="56" viewBox="0 0 74 56" aria-hidden="true"><ellipse cx="37" cy="50" rx="28" ry="5" fill="var(--line)"/><path d="M14 30h46l-5 18H19z" fill="var(--org2)" stroke="var(--org)" stroke-width="1.5"/><path d="M17 30c0-10 9-18 20-18s20 8 20 18" fill="var(--card)" stroke="var(--navy)" stroke-width="1.5"/><circle cx="37" cy="9" r="4" fill="var(--org)"/></svg><b>${esc(a)}</b>${esc(b||"")}${btn?`<div style="margin-top:14px"><button class="btn pri" data-new>＋ ${esc(t("newOrder"))}</button></div>`:""}</div>`;
const stSel=o=>`<select class="st s-${ost(o)}" data-st aria-label="${esc(t("statusT"))}">${STATUS.map(s=>`<option value="${s}" ${s===ost(o)?"selected":""}>${esc(t("st_"+s))}</option>`).join("")}</select>`;
const payB=o=>{const p=opay(o);return`<span class="b p-${p}">${esc(t("pay_"+p))}${p==="deposit"?" · "+esc(nf().format(r2(due(o)))):""}</span>`};
const waA=(o,kind)=>{const l=waLink(o.phone,waMsg(kind||autoKind(o),o));return l?`<a class="ic w" href="${esc(l)}" target="_blank" rel="noopener" aria-label="WhatsApp" title="WhatsApp" data-wa>${ICO.w}</a>`:""};

function render(){
 buildCustomers();
 if(view==="dash"||view==="rep")renderDash();else if(view==="orders"){sChips();renderOrders()}else if(view==="cust")renderCust();else if(view==="exp")renderExp();else if(view==="team")renderTeam();else if(view==="trash")renderTrash();else renderProds();
 const names=new Set(),areas=new Set(),prods=new Set(catalog.map(c=>c.name));
 CUST.forEach(c=>{names.add(c.name);if(c.area)areas.add(c.area)});orders.forEach(o=>(o.items||[]).forEach(i=>i.name&&prods.add(i.name)));
 $("#custList").innerHTML=[...names].slice(0,300).map(n=>`<option value="${esc(n)}">`).join("");
 $("#areaList").innerHTML=[...areas].slice(0,200).map(n=>`<option value="${esc(n)}">`).join("");
 $("#prodList").innerHTML=[...prods].slice(0,200).map(n=>`<option value="${esc(n)}">`).join("");
 $("#expCats").innerHTML=[...new Set(expenses.map(e=>e.desc).filter(Boolean))].slice(0,100).map(n=>`<option value="${esc(n)}">`).join("");
 if(viewingCust&&$("#dCust").open)renderCustBody(false);
}

/* ---- dashboard ---- */
let trendData=[];
function miniRow(o,extra){return`<div class="kv" style="padding:9px 0;border-bottom:1px solid var(--line);cursor:pointer;align-items:center" data-open="${esc(o.id)}"><span style="min-width:0"><b>${esc(o.customer)}</b><span class="small">${extra}</span></span><span style="display:flex;gap:6px;align-items:center">${waA(o)}</span></div>`}
function renderDash(){
 $("#todayLbl").textContent=new Date().toLocaleDateString(loc(),{weekday:"long",day:"numeric",month:"long"});
 const td=today(),tm=addD(td,1),act=orders.filter(o=>ACTIVE.includes(ost(o)));
 const lateL=act.filter(o=>ddate(o)<td),todayL=act.filter(o=>ddate(o)===td),tomL=act.filter(o=>ddate(o)===tm),dueL=orders.filter(o=>due(o)>0),dueSum=dueL.reduce((s,o)=>s+due(o),0);
 const hr=new Date().getHours();$("#hello").textContent=t(hr<12?"helloM":hr<17?"helloA":"helloE");
 $("#agenda").innerHTML=[["a1","agToday",todayL.length,"deliveries",tomL.length?`${t("tomorrow")}: ${tomL.length}`:""],[lateL.length?"a2 warn":"a2","agLate",lateL.length,"late",""],["a3","agDue",money(dueSum),"due",`${dueL.length} ${t("agOrders")}`]].map(([c,k,v,g,s])=>`<button class="ag ${c}" data-goto="${g}"><span>${esc(t(k))}</span><b class="num ${c.includes("warn")?"neg":""}">${esc(v)}</b>${s?`<span>${esc(s)}</span>`:""}</button>`).join("");
 /* every order not delivered yet, nearest delivery date first (overdue ones come first) */
 const up=[...act].sort((a,b)=>ddate(a).localeCompare(ddate(b))||String(a.id).localeCompare(String(b.id)));$("#upN").textContent=loadedO&&up.length?`(${up.length})`:"";
 const when=o=>{const d=ddate(o);return d<td?`<span class="neg">${t("late")} · ${esc(sdate(d))}</span>`:d===td?t("todayW"):d===tm?t("tomorrow"):esc(sdate(d))};
 $("#upList").innerHTML=!loadedO?`<p class="sub">${t("loading")}</p>`:up.length?up.map(o=>miniRow(o,`${when(o)} · <span class="b s-${ost(o)}">${esc(t("st_"+ost(o)))}</span> · ${esc(money(o.price))}`)).join(""):`<p class="sub">${t("noUp")}</p>`;
 const dl=[...dueL].sort((a,b)=>due(b)-due(a)).slice(0,6);
 $("#dueList").innerHTML=!loadedO?`<p class="sub">${t("loading")}</p>`:dl.length?dl.map(o=>miniRow(o,`<span class="oid">${esc(o.id)}</span> · ${t("remaining")}: <b class="neg">${esc(money(due(o)))}</b>`)).join(""):`<p class="sub">${t("noDue")}</p>`;

 $("#perT").textContent=perName();
 {const[ma,mb]=rangeOf(G),mo=orders.filter(o=>live(o)&&inR(o.date,[ma,mb])),mr=mo.reduce((s,o)=>s+(+o.price||0),0),mp=mo.reduce((s,o)=>s+profit(o),0);
  $("#month").innerHTML=[[t("revenue"),money(mr)],[t("netProfit"),money(mp)],[t("orders"),nf().format(mo.length)]].map(([a,b])=>`<div><span>${esc(a)}</span><b class="num">${esc(b)}</b></div>`).join("")}
 const R=rangeOf(ranges.d),os=orders.filter(o=>live(o)&&inR(o.date,R)),es=expenses.filter(e=>inR(e.date,R));
 const rev=os.reduce((s,o)=>s+(+o.price||0),0),cost=os.reduce((s,o)=>s+(+o.cost||0),0),np=rev-cost,ex=es.reduce((s,e)=>s+(+e.amount||0),0);
 const aov=os.length?rev/os.length:0,mg=rev?np/rev*100:0,after=np-ex,pf=v=>nf().format(Math.round(v*10)/10)+"%";
 const k=[["k1",t("revenue"),money(rev),`${os.length} ${t("ordersN")}`],["k2",t("netProfit"),money(np),`${t("margin")}: ${pf(mg)}`],["k3",t("orders"),nf().format(os.length),""],["k4",t("aov"),money(aov),""]];
 $("#kpis").innerHTML=k.map(([c,a,b,s])=>`<div class="card kpi ${c}"><span>${esc(a)}</span><b class="num ${String(b).startsWith("-")?"neg":""}">${esc(b)}</b>${s?`<small>${esc(s)}</small>`:""}</div>`).join("");
 $("#kpis2").innerHTML=[[t("costs"),money(cost)],[t("expenses"),money(ex)],[t("margin"),pf(mg)],[`${t("netProfit")} ${t("afterExp")}`,money(after)]].map(([a,b])=>`<div><span>${esc(a)}</span><b class="num ${String(b).startsWith("-")?"neg":""}">${esc(b)}</b></div>`).join("");
 // trend
 let[a,b]=R;
 if(ranges.d.k==="all"||(ranges.d.k==="custom"&&(!ranges.d.from||!ranges.d.to))){const ds=os.map(o=>o.date).sort();if(!ranges.d.from||ranges.d.k==="all")a=ds[0]||td;if(!ranges.d.to||ranges.d.k==="all")b=ds[ds.length-1]||td}
 const days=dayDiff(a,b)+1,monthly=days>62,map=new Map();
 if(!monthly){for(let d=a,i=0;d<=b&&i<70;d=addD(d,1),i++)map.set(d,{r:0,p:0})}
 else{const e=pd(b);for(let d=new Date(pd(a).getFullYear(),pd(a).getMonth(),1),i=0;d<=e&&i<120;d.setMonth(d.getMonth()+1),i++)map.set(ymd(d).slice(0,7),{r:0,p:0})}
 os.forEach(o=>{const m=map.get(monthly?o.date.slice(0,7):o.date);if(m){m.r+=+o.price||0;m.p+=profit(o)}});
 trendData=[...map].map(([k,v])=>({k,monthly,...v}));drawTrend();
 const tot=Math.max(rev,cost+ex,1),seg=[[cost,"var(--navy)",t("costs")],[ex,"#9aa2bb",t("expenses")],[Math.max(after,0),"var(--good)",`${t("netProfit")} ${t("afterExp")}`]];
 $("#split").innerHTML=rev||ex?`<div class="split">${seg.map(([v,c])=>`<i style="width:${v/tot*100}%;background:${c}"></i>`).join("")}</div>${seg.map(([v,c,l])=>`<div class="kv"><span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:${c};margin-inline-end:6px"></i>${esc(l)}</span><b class="num">${esc(money(v))}</b></div>`).join("")}`:`<p class="sub">${t("noData")}</p>`;
 const pm=new Map();os.forEach(o=>(o.items||[]).forEach(i=>{const n=String(i.name||"").trim();if(n)pm.set(n,(pm.get(n)||0)+kgOf(i))}));
 $("#topProds").innerHTML=bars([...pm].sort((x,y)=>y[1]-x[1]).slice(0,6),v=>nf().format(r2(v))+" "+t("kg"));
 // customer analytics
 const cs=new Map();os.forEach(o=>{const c=custOf(o);if(!c)return;let e=cs.get(c.key);if(!e){e={c,rev:0,n:0};cs.set(c.key,e)}e.rev+=+o.price||0;e.n++});
 let nN=0,nR=0,rN=0,rR=0;cs.forEach(e=>{if(inR(e.c.first,R)){nN++;rN+=e.rev}else{nR++;rR+=e.rev}});
 $("#newRet").innerHTML=cs.size?`<div class="split"><i style="width:${rN/Math.max(rev,1)*100}%;background:var(--pri)"></i><i style="width:${rR/Math.max(rev,1)*100}%;background:var(--navy)"></i></div>
  <div class="kv"><span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:var(--pri);margin-inline-end:6px"></i>${t("newC")}: <b class="num">${nN}</b></span><b class="num">${esc(money(rN))}</b></div>
  <div class="kv"><span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:var(--navy);margin-inline-end:6px"></i>${t("retC")}: <b class="num">${nR}</b></span><b class="num">${esc(money(rR))}</b></div>`:`<p class="sub">${t("noData")}</p>`;
 $("#topCust").innerHTML=bars([...cs.values()].sort((x,y)=>y.rev-x.rev).slice(0,5).map(e=>[e.c.name,e.rev,e.c.key]),money,"cust");
 const sm=new Map();os.forEach(o=>{const s=o.source||custOf(o)?.source||"";const l=s?t("src_"+s):t("src_none");sm.set(l,(sm.get(l)||0)+(+o.price||0))});
 $("#bySrc").innerHTML=bars([...sm].sort((x,y)=>y[1]-x[1]).slice(0,7),money);
 const am=new Map();os.forEach(o=>{const l=(o.area||"").trim()||t("noArea");am.set(l,(am.get(l)||0)+1)});
 {const sm2=new Map();os.forEach(o=>{const l=o.createdByStaff?(staffName(o.createdByStaff)||t("noStaff")):t("noStaff");const e=sm2.get(l)||[0,0];e[0]++;e[1]+=+o.price||0;sm2.set(l,e)});
  $("#byStaff").innerHTML=bars([...sm2].sort((x,y)=>y[1][1]-x[1][1]).map(([n,[c,r]])=>[`${n} · ${nf().format(c)} ${t("ordersN")}`,r]),money)}
 $("#byArea").innerHTML=bars([...am].sort((x,y)=>y[1]-x[1]).slice(0,7),v=>`${nf().format(v)} ${t("ordersN")}`);
}
function bars(list,fmt,kind){if(!list.length)return`<p class="sub">${t("noData")}</p>`;const mx=Math.max(...list.map(x=>x[1]),1);
 return list.map(([n,v,k])=>`<div class="bar-row" ${kind==="cust"?`data-cust="${esc(k)}" style="cursor:pointer"`:""}><span>${esc(n)}</span><b class="num">${esc(fmt(v))}</b><div class="tr"><i style="width:${v/mx*100}%"></i></div></div>`).join("")}

const trendSvg=$("#trend");
function drawTrend(){
 const s=trendSvg,W=s.clientWidth,H=s.clientHeight;if(!W||!H)return;
 const d=trendData;
 if(!d.length||!d.some(x=>x.r||x.p)){s.innerHTML=`<text x="${W/2}" y="${H/2}" text-anchor="middle" fill="var(--mut)" font-size="14">${esc(t("noData"))}</text>`;return}
 const small=W<520,Lm=small?8:56,Rm=10,Tp=12,B=26,iw=W-Lm-Rm,ih=H-Tp-B;
 const mx=Math.max(...d.map(x=>Math.max(x.r,x.p)),1),mn=Math.min(0,...d.map(x=>x.p));
 const nice=v=>{const p=10**Math.floor(Math.log10(v||1)),n=v/p;return(n<=1?1:n<=2?2:n<=5?5:10)*p};
 const top=nice(mx),y=v=>Tp+ih*(1-(v-mn)/(top-mn)),bw=iw/d.length,w=Math.max(1,Math.min(16,bw*.36));
 let g="";
 if(!small)for(let i=0;i<=4;i++){const v=mn+(top-mn)*i/4,yy=y(v);g+=`<line x1="${Lm}" x2="${W-Rm}" y1="${yy}" y2="${yy}" stroke="var(--line)"/><text x="${Lm-8}" y="${yy+4}" text-anchor="end" font-size="11" fill="var(--mut)">${esc(nf().format(Math.round(v)))}</text>`}
 const step=Math.ceil(d.length/(small?5:10));
 d.forEach((x,i)=>{const cx=Lm+bw*i+bw/2,y0=y(0);
  g+=`<rect x="${cx-w-1}" y="${y(x.r)}" width="${w}" height="${Math.max(0,y0-y(x.r))}" rx="3" fill="var(--navy)"><title>${esc(x.k)} · ${esc(money(x.r))}</title></rect>`;
  g+=`<rect x="${cx+1}" y="${Math.min(y(x.p),y0)}" width="${w}" height="${Math.abs(y0-y(x.p))}" rx="2" fill="${x.p<0?"var(--bad)":"var(--good)"}"><title>${esc(x.k)} · ${esc(money(x.p))}</title></rect>`;
  if(i%step===0){const dt=x.monthly?pd(x.k+"-01").toLocaleDateString(loc(),{month:"short"}):pd(x.k).getDate()+"/"+(pd(x.k).getMonth()+1);g+=`<text x="${cx}" y="${H-7}" text-anchor="middle" font-size="11" fill="var(--mut)">${esc(dt)}</text>`}});
 g+=`<line x1="${Lm}" x2="${W-Rm}" y1="${y(0)}" y2="${y(0)}" stroke="var(--mut)" stroke-opacity=".5"/>`;
 s.setAttribute("direction","ltr");s.innerHTML=g;
}
const trendRO=new ResizeObserver(drawTrend);trendRO.observe(trendSvg);

/* ---- orders ---- */
const byDate=(a,b)=>(b.date||"").localeCompare(a.date||"")||(b.num||0)-(a.num||0);
function filteredOrders(){
 const R=rangeOf(ranges.o),qq=norm(q),qd=digits(q);
 let l=orders.filter(o=>inR(o.date,R)&&(sFilter==="all"||(sFilter==="active"?ACTIVE.includes(ost(o)):sFilter==="due"?due(o)>0:ost(o)===sFilter))
  &&(!qq||norm(o.customer).includes(qq)||String(o.id).toLowerCase().includes(qq)||(qd.length>=3&&digits(o.phone).includes(qd))||(qd&&String(o.num).includes(qd))));
 const[f,dir]=sort.split("-"),m=dir==="asc"?1:-1;
 l.sort(f==="date"?(a,b)=>-m*byDate(a,b):f==="del"?(a,b)=>ddate(a).localeCompare(ddate(b)):f==="rev"?(a,b)=>m*((+a.price||0)-(+b.price||0)):(a,b)=>m*(profit(a)-profit(b)));
 return l;
}
function orderCards(l){return`<div class="ocards">${l.map(o=>`<div class="oc" data-open="${esc(o.id)}"><div class="r1"><div><b>${esc(o.customer)}</b><span class="small"><span class="oid">${esc(o.id)}</span>${o.area?" · "+esc(o.area):""}</span></div><span class="amt num">${esc(money(o.price))}</span></div><div class="its">${esc(itemsText(o))}</div><div class="r3">${stSel(o)}${payB(o)}<span class="meta">🚚 ${esc(sdate(ddate(o)))}</span>${waA(o)}</div></div>`).join("")}</div>`}
function orderTable(l){
 return`<div class="card scroll" style="padding:4px 10px"><table><thead><tr><th>${t("oid")}</th><th>${t("custS")}</th><th>${t("products")}</th><th class="r">${t("total")}</th>${IS_OWNER?`<th class="r">${t("costS")}</th><th class="r">${t("netProfit")}</th>`:""}<th>${t("ddate")}</th><th>${t("statusT")}</th><th>${t("payT")}</th><th class="r">${t("actions")}</th></tr></thead><tbody>${l.map(o=>{const p=profit(o),dd=ddate(o),late=ACTIVE.includes(ost(o))&&dd<today();return`<tr data-open="${esc(o.id)}"><td><span class="oid">${esc(o.id)}</span><span class="small">${esc(fdate(o.date))}</span>${o.createdByStaff&&staffName(o.createdByStaff)?`<span class="small">${esc(t("by"))} ${esc(staffName(o.createdByStaff))}</span>`:""}</td><td><b>${esc(o.customer)}</b>${o.phone?`<span class="ph num">${esc(o.phone)}</span>`:""}<span class="small">${esc([o.area,o.address].filter(Boolean).join(" · "))}</span></td><td class="items">${esc(itemsText(o))}</td><td class="r num">${esc(money(o.price))}</td>${IS_OWNER?`<td class="r num">${esc(money(o.cost))}</td><td class="r num ${p<0?"neg":"pos"}">${esc(money(p))}</td>`:""}<td class="num ${late?"neg":""}">${esc(sdate(dd))}</td><td>${stSel(o)}</td><td>${payB(o)}</td><td class="r"><div class="acts">${waA(o)}<button class="ic" data-a="edit" aria-label="${t("edit")}" title="${t("edit")}">${ICO.e}</button>${IS_OWNER?`<button class="ic del" data-a="del" aria-label="${t("delete")}" title="${t("delete")}">${ICO.d}</button>`:""}</div></td></tr>`}).join("")}</tbody></table></div>`}
function renderOrders(){
 const el=$("#oList");
 if(!loadedO){el.innerHTML=`<p class="empty">${t("loading")}</p>`;return}
 if(!orders.length){el.innerHTML=emptyBox(t("noOrders"),t("noOrdersSub"),true);return}
 const l=filteredOrders();
 if(!l.length){el.innerHTML=G.k!=="all"&&!q&&sFilter==="all"?emptyBox(t("noInPeriod"),t("noInPeriodSub"))+allBtn():emptyBox(t("noMatch"),t("noMatchSub"))+allBtn();return}
 const rv=l.filter(live).reduce((s,o)=>s+(+o.price||0),0),pr=l.filter(live).reduce((s,o)=>s+profit(o),0),du=l.reduce((s,o)=>s+due(o),0);
 el.innerHTML=(isMob()?orderCards(l):orderTable(l))+`<div class="foot"><span>${t("shown")}: <b class="num">${l.length}</b></span><span>${t("sumRev")}: <b class="num">${esc(money(rv))}</b></span>${IS_OWNER?`<span>${t("sumPro")}: <b class="num">${esc(money(pr))}</b></span>`:""}<span>${t("sumDue")}: <b class="num">${esc(money(du))}</b></span>${isMob()?"":`<span style="margin-inline-start:auto">${t("kbd")}</span>`}</div>`;
}
let mobWas=isMob();matchMedia("(max-width:760px)").addEventListener("change",()=>{if(isMob()!==mobWas){mobWas=isMob();render()}});
$("#q").oninput=e=>{q=e.target.value;renderOrders()};
$("#sort").onchange=e=>{sort=e.target.value;renderOrders()};
document.addEventListener("click",e=>{
 if(e.target.closest("[data-new]")){openOrder();return}
 if(e.target.closest("[data-wa],select,[data-export]"))return;
 const cu=e.target.closest("[data-cust]");if(cu&&!e.target.closest("dialog#dCust")){openCust(cu.dataset.cust);return}
 const row=e.target.closest("[data-open]");if(!row)return;
 const o=orders.find(x=>x.id===row.dataset.open);if(!o)return;
 const a=e.target.closest("[data-a]")?.dataset.a;
 if(a==="edit")openOrder(o);else if(a==="del")askDel(o);else openView(o);
});
document.addEventListener("change",async e=>{const s=e.target.closest("[data-st]");if(!s)return;const row=s.closest("[data-open]")||(s.closest("#dView")&&{dataset:{open:viewing?.id}});const o=orders.find(x=>x.id===row?.dataset.open);if(!o)return;
 const v=s.value,prev=ost(o);s.className="st s-"+v;if(v===prev)return;
 const ok=await updateOrder(o.id,{...clean(o),status:v});
 if(ok){o.status=v;toast(t("stSaved",{s:t("st_"+v)}));render();if($("#dView").open&&viewing?.id===o.id)openView(orders.find(x=>x.id===o.id)||o)}else{s.value=prev;s.className="st s-"+prev}});

/* ---- customers ---- */
function renderCust(){
 const el=$("#cList");
 if(!loadedO){el.innerHTML=`<p class="empty">${t("loading")}</p>`;return}
 let l=[...CUST.values()].filter(c=>c.count>0||c.orders.length);
 if(!l.length){el.innerHTML=emptyBox(t("noCust"),t("noCustSub"),true);return}
 if(G.k!=="all"){const GR=rangeOf(G);l=l.filter(c=>c.orders.some(o=>live(o)&&inR(o.date,GR)));if(!l.length){el.innerHTML=emptyBox(t("noInPeriod"),t("noInPeriodSub"))+allBtn();return}}
 const qq=norm(cq),qd=digits(cq);
 l=l.filter(c=>(cFilter==="all"||(cFilter==="new"?c.count===1:cFilter==="ret"?c.count>=2:c.away!=null&&c.away>=awayDays))&&(!qq||norm(c.name).includes(qq)||norm(c.area).includes(qq)||norm(c.address).includes(qq)||(qd.length>=3&&digits(c.phone).includes(qd))));
 l.sort(csort==="spent"?(a,b)=>b.spent-a.spent:csort==="count"?(a,b)=>b.count-a.count:csort==="recent"?(a,b)=>(b.last||"").localeCompare(a.last||""):(a,b)=>(b.away??-1)-(a.away??-1));
 if(!l.length){el.innerHTML=emptyBox(t("noMatch"),t("noMatchSub"))+allBtn();return}
 const ago=c=>c.away==null?"":c.away===0?t("todayAgo"):t("daysAgo",{n:c.away});
 const wa=c=>{const lk=waLink(c.phone,t("msgBack",{n:(c.name||"").split(" ")[0],fav:c.fav||t("ourSweets")}));return lk?`<a class="ic w" href="${esc(lk)}" target="_blank" rel="noopener" data-wa aria-label="WhatsApp">${ICO.w}</a>`:""};
 if(isMob()){el.innerHTML=`<div class="ocards">${l.map(c=>`<div class="oc" data-cust="${esc(c.key)}"><div class="r1"><div><b>${esc(c.name)}</b><span class="small">${c.phone?`<span class="ph num" style="display:inline">${esc(c.phone)}</span>`:""}${c.area?" · "+esc(c.area):""}</span></div><span class="amt num">${esc(money(c.spent))}</span></div><div class="r3" style="margin-top:8px"><span class="b s-new">${c.count} ${t("ordersN")}</span><span class="meta">${t("lastO")}: ${esc(ago(c))}</span>${wa(c)}</div></div>`).join("")}</div>`;return}
 el.innerHTML=`<div class="card scroll" style="padding:4px 10px"><table><thead><tr><th>${t("custS")}</th><th>${t("area")}</th><th class="r">${t("ordersN")}</th><th class="r">${t("spent")}</th>${IS_OWNER?`<th class="r">${t("netProfit")}</th>`:""}<th class="r">${t("avgO")}</th><th>${t("lastO")}</th><th>${t("source")}</th><th>${t("fav")}</th><th></th></tr></thead><tbody>${l.map(c=>`<tr data-cust="${esc(c.key)}"><td><b>${esc(c.name)}</b>${c.phone?`<span class="ph num">${esc(c.phone)}</span>`:""}</td><td>${esc(c.area||"")}<span class="small">${esc(c.address||"")}</span></td><td class="r num">${c.count}</td><td class="r num">${esc(money(c.spent))}</td>${IS_OWNER?`<td class="r num pos">${esc(money(c.profit))}</td>`:""}<td class="r num">${esc(money(c.count?c.spent/c.count:0))}</td><td class="num ${c.away>=awayDays?"neg":""}">${esc(fdate(c.last))}<span class="small">${esc(ago(c))}</span></td><td>${c.source?esc(t("src_"+c.source)):""}</td><td class="items">${esc(c.fav)}</td><td class="r">${wa(c)}</td></tr>`).join("")}</tbody></table></div><div class="foot"><span>${t("shown")}: <b class="num">${l.length}</b></span><span>${t("spent")}: <b class="num">${esc(money(l.reduce((s,c)=>s+c.spent,0)))}</b></span></div>`;
}
$("#cq").oninput=e=>{cq=e.target.value;renderCust()};
$("#csort").onchange=e=>{csort=e.target.value;renderCust()};
const dCu=$("#dCust");
function openCust(key){viewingCust=key;renderCustBody(true);if(!dCu.open)dCu.showModal()}
function renderCustBody(fresh){
 const c=CUST.get(viewingCust);if(!c)return;
 $("#cuTitle").textContent=c.name;
 const first=(c.name||"").split(" ")[0],call=digits(c.phone);
 const notesVal=fresh?c.notes:($("#cuNotes")?.value??c.notes),srcVal=fresh?c.source:($("#cuSrc")?.value??c.source);
 const list=[...c.orders].sort(byDate);
 $("#cuBody").innerHTML=`<dl class="dl">${c.phone?`<dt>${t("phone")}</dt><dd><span class="num" dir="ltr">${esc(c.phone)}</span></dd>`:""}<dt>${t("addr")}</dt><dd>${esc([c.area,c.address].filter(Boolean).join(" · "))}</dd></dl>
 ${c.phone?`<div class="wrow" style="margin-top:12px"><a class="btn wa" href="${esc(waLink(c.phone,t("msgBack",{n:first,fav:c.fav||t("ourSweets")})))}" target="_blank" rel="noopener">${ICO.w} ${t("waBack")}</a><a class="btn ghost" href="tel:${esc(call)}">${t("call")}</a></div>`:""}
 <div class="stats"><div><span>${t("ordersN")}</span><b class="num">${c.count}</b></div><div><span>${t("spent")}</span><b class="num">${esc(money(c.spent))}</b></div><div><span>${t("avgO")}</span><b class="num">${esc(money(c.count?c.spent/c.count:0))}</b></div><div><span>${t("firstO")}</span><b class="num" style="font-size:14px">${esc(fdate(c.first))}</b></div><div><span>${t("lastO")}</span><b class="num" style="font-size:14px">${esc(fdate(c.last))}</b></div><div><span>${t("fav")}</span><b style="font-size:14px">${esc(c.fav||"—")}</b></div></div>
 <div class="row2"><label class="f"><span>${t("source")}</span><select id="cuSrc"><option value="">${t("src_none")}</option>${SOURCES.map(s=>`<option value="${s}" ${s===srcVal?"selected":""}>${t("src_"+s)}</option>`).join("")}</select></label><span></span></div>
 <label class="f"><span>${t("cNotes")}</span><textarea id="cuNotes" style="border:1px solid var(--line);background:var(--bg);border-radius:10px;padding:10px 12px;font-size:16px;min-height:80px"></textarea></label>
 <h3 style="font-size:16px;margin:6px 0 8px">${t("tOrders")}</h3>
 <div class="mlist">${list.map(o=>`<button data-open="${esc(o.id)}" style="font-weight:400;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 10px"><span><span class="oid">${esc(o.id)}</span> · ${esc(fdate(o.date))}</span><b class="num">${esc(money(o.price))}</b><span class="small">${esc(itemsText(o))}</span><span class="b s-${ost(o)}">${esc(t("st_"+ost(o)))}</span></button>`).join("")}</div>`;
 $("#cuNotes").value=notesVal;
}
$("#cuSave").onclick=async()=>{const c=CUST.get(viewingCust);if(!c)return;const body={notes:$("#cuNotes").value.trim(),source:$("#cuSrc").value,name:c.name};
 if(await dbDo(sb.from("customer_notes").upsert({key:c.key,name:c.name,notes:body.notes||null,source:body.source||null}))){custDocs[c.key]=body;toast(t("notesSaved"));render()}};
$("#cuNew").onclick=()=>{const c=CUST.get(viewingCust);dCu.close();openOrder(null,c)};
dCu.addEventListener("click",e=>{const b=e.target.closest("[data-open]");if(!b)return;const o=orders.find(x=>x.id===b.dataset.open);if(o){dCu.close();openView(o)}});

/* ---- expenses ---- */
function renderExp(){
 const R=rangeOf(ranges.e),l=expenses.filter(e=>inR(e.date,R)).sort((a,b)=>(b.date||"").localeCompare(a.date||""));
 const el=$("#eTable");
 if(!loadedE){el.innerHTML=`<p class="empty">${t("loading")}</p>`;return}
 if(!l.length){el.innerHTML=G.k!=="all"&&expenses.length?emptyBox(t("noInPeriod"),t("noInPeriodSub"))+allBtn():emptyBox(t("noExp"),t("expHint"));return}
 el.innerHTML=`<div class="elist">${l.map(e=>`<div class="erow" data-e="${esc(e.id)}"><div class="ed"><b>${esc(e.desc)}</b><span class="num">${esc(fdate(e.date))}</span></div><span class="ea num">${esc(money(e.amount))}</span><button class="ic del" data-ed aria-label="${t("delete")}">✕</button></div>`).join("")}</div><div class="foot"><span>${t("expenses")}: <b class="num">${esc(money(l.reduce((a,e)=>a+(+e.amount||0),0)))}</b></span></div>`;
}
$("#eTable").addEventListener("click",ev=>{const b=ev.target.closest("[data-ed]");if(!b)return;const id=b.closest("[data-e]").dataset.e,x=expenses.find(e=>e.id===id);if(!x)return;
 confirmBox(t("delExp",{n:x.desc}),async()=>{if(await dbDo(sb.from("expenses").delete().eq("id",id))){expenses=expenses.filter(e=>e.id!==id);toast(t("deleted"));render()}})});
$("#exT").value=today();
$("#expForm").addEventListener("submit",async ev=>{ev.preventDefault();
 const d=$("#exD").value.trim(),a=Number(toLat($("#exA").value)),dt=$("#exT").value||today();
 $("#exD").setAttribute("aria-invalid",!d);$("#exA").setAttribute("aria-invalid",!(a>0));
 if(!d||!(a>0)){$("#exErr").textContent=t("eExp");return}$("#exErr").textContent="";
 const r=await dbDo(sb.from("expenses").insert({description:d,amount:r2(a),expense_date:dt}).select().single());
 if(r){expenses.push(expFromDb(r));$("#exD").value="";$("#exA").value="";toast(t("expSaved"));render()}});

/* ---- products ---- */
let pDraft=null;
function renderProds(){
 if(!pDraft)pDraft=catalog.map(c=>({...c}));
 const el=$("#pTable");
 if(!loadedC){el.innerHTML=`<p class="empty">${t("loading")}</p>`;return}
 if(!pDraft.length){el.innerHTML=`<div class="empty"><b>${t("noProds")}</b>${t("prodHint")}</div>`;return}
 const inp=(c,f,type)=>`<input data-f="${f}" ${type?`type="number" inputmode="decimal" min="0" step="0.01"`:""} value="${esc(c[f])}" aria-label="${t({name:"pName",price:"pPrice",cost:"pCost"}[f])}" style="border:1px solid var(--line);background:var(--bg);border-radius:10px;padding:8px 10px;min-height:44px;font-size:16px;width:100%">`;
 const hl=c=>{const ok=+c.price>0&&c.cost!==""&&+c.cost>=0;if(!ok)return"";const p=unitPriceOf({price:+c.price},true),k=unitCostOf({cost:+c.cost},true);return t("halfLine",{p:money(p),c:money(k),m:money(r2(p-k))})};
 el.innerHTML=`<p class="small hrule">${esc(t("halfRule"))}</p>`+(isMob()?`<div class="ocards" style="padding-top:8px">${pDraft.map((c,i)=>`<div data-p="${i}" style="border-bottom:1px solid var(--line);padding-bottom:10px;display:grid;gap:6px"><div style="display:flex;gap:6px">${inp(c,"name")}<button class="ic del" data-pd aria-label="${t("delete")}">✕</button></div><div class="row2"><label class="small">${t("pPrice")}${inp(c,"price",1)}</label><label class="small">${t("pCost")}${inp(c,"cost",1)}</label></div><span class="small" data-m>${t("pMargin")}: ${esc(money((+c.price||0)-(+c.cost||0)))}</span><span class="small hl" data-h>${esc(hl(c))}</span></div>`).join("")}</div>`
 :`<table><thead><tr><th>${t("pName")}</th><th>${t("pPrice")}</th><th>${t("pCost")}</th><th class="r">${t("pMargin")}</th><th></th></tr></thead><tbody>${pDraft.map((c,i)=>{const m=(+c.price||0)-(+c.cost||0);return`<tr data-p="${i}" style="cursor:default"><td>${inp(c,"name")}</td><td>${inp(c,"price",1)}</td><td>${inp(c,"cost",1)}</td><td class="r num ${m<0?"neg":"pos"}" data-m>${esc(money(m))}</td><td class="r"><button class="ic del" data-pd aria-label="${t("delete")}">✕</button></td></tr><tr class="hrow" style="cursor:default"><td colspan="5"><span class="small hl" data-hi="${i}">${esc(hl(c))}</span></td></tr>`}).join("")}</tbody></table>`);
 renderProds.hl=hl;
}
$("#pTable").addEventListener("input",e=>{const f=e.target.dataset.f,row=e.target.closest("[data-p]");if(!f||!row)return;const c=pDraft[+row.dataset.p];c[f]=f==="name"?e.target.value:e.target.value===""?"":Number(e.target.value);
 const m=(+c.price||0)-(+c.cost||0),td=row.querySelector("[data-m]");td.textContent=isMob()?`${t("pMargin")}: ${money(m)}`:money(m);const h=row.querySelector("[data-h]")||$("#pTable").querySelector(`[data-hi="${row.dataset.p}"]`);if(h&&renderProds.hl)h.textContent=renderProds.hl(c)});
$("#pTable").addEventListener("click",e=>{const b=e.target.closest("[data-pd]");if(!b)return;pDraft.splice(+b.closest("[data-p]").dataset.p,1);renderProds()});
$("#pAdd").onclick=()=>{pDraft=pDraft||[];pDraft.push({id:"p"+Date.now().toString(36),name:"",price:"",cost:""});renderProds();const all=document.querySelectorAll('#pTable [data-f="name"]');all[all.length-1]?.focus()};
$("#pSave").onclick=async()=>{const list=(pDraft||[]).map(c=>({id:c.id||("p"+Math.random().toString(36).slice(2,8)),name:String(c.name||"").trim(),price:Number(c.price),cost:Number(c.cost)}));
 if((pDraft||[]).some(c=>c.cost===""||c.cost==null)||list.some(c=>!c.name||!(c.price>0)||!(c.cost>=0))){$("#pErr").textContent=t("eProd");return}$("#pErr").textContent="";
 $("#pSave").disabled=true;const ok=await saveCatalog(list);$("#pSave").disabled=false;
 if(ok){pDraft=null;await loadProducts();toast(t("prodSaved"));render()}};

/* ================= order form ================= */
const dO=$("#dOrder");
const cat=n=>catalog.find(c=>c.name===String(n||"").trim());
const OTHER="__other";
const prodOpts=sel=>`<option value="">${esc(t("pickProd"))}</option>${catalog.map(c=>`<option value="${esc(c.name)}" ${c.name===sel?"selected":""}>${esc(c.name)}</option>`).join("")}<option value="${OTHER}" ${sel===OTHER?"selected":""}>${esc(t("otherProd"))}</option>`;
function itemRow(n="",qn=1,unit){const d=document.createElement("div");d.className="it";d.dataset.u=unit==="half"?"half":"kg";
 const known=!n||!!cat(n);
 d.innerHTML=`<select class="ps" aria-label="${esc(t("products"))}">${prodOpts(known?n:OTHER)}</select><input class="pq num" type="number" inputmode="decimal" min="0.05" step="0.25" value="${esc(qn)}" aria-label="${esc(t("qty"))}"><button type="button" class="ic del" aria-label="remove">✕</button><input class="pn" autocomplete="off" placeholder="${esc(t("prodPh"))}" value="${esc(n)}" ${known?"hidden":""}><div class="usz" title="${esc(t("halfNote"))}"><button type="button" data-u="kg">${esc(t("kgU"))}</button><button type="button" data-u="half">${esc(t("halfKg"))}</button><span class="lt num"></span></div>`;
 const ps=d.querySelector(".ps"),pn=d.querySelector(".pn"),pq=d.querySelector(".pq");
 const sizeUI=()=>{const h=d.dataset.u==="half";d.querySelectorAll("[data-u]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.u===d.dataset.u));pq.step=h?"1":"0.25";pq.min=h?"1":"0.05";pq.setAttribute("aria-label",h?t("halfKg"):t("qty"))};
 d.querySelector(".usz").addEventListener("click",e=>{const b=e.target.closest("[data-u]");if(!b)return;if(b.dataset.u==="half"&&d.dataset.u!=="half")pq.value=Math.max(1,Math.round(+pq.value||1));d.dataset.u=b.dataset.u;sizeUI();calcTotals()});
 ps.onchange=()=>{if(ps.value===OTHER){pn.hidden=false;pn.value="";pn.focus()}else{pn.hidden=true;pn.value=ps.value;if(ps.value)pq.select?.()}calcTotals()};
 d.querySelector("button").onclick=()=>{if($("#fItems").children.length>1)d.remove();else{ps.value="";pn.value="";pn.hidden=true;pq.value=1;d.dataset.u="kg";sizeUI()}calcTotals()};
 pn.addEventListener("input",calcTotals);pq.addEventListener("input",calcTotals);
 sizeUI();return d}
$("#addItem").onclick=()=>{const r=itemRow();$("#fItems").append(r);r.querySelector(".ps").focus()};
function quick(){$("#quick").hidden=true;document.querySelectorAll("#fItems .ps").forEach(ps=>{const v=ps.value;ps.innerHTML=prodOpts(v)})}
const num=id=>{const v=toLat($(id).value).trim();return v===""?0:Number(v)};
function calcTotals(){let P=0,C=0,all=true,any=false;
 document.querySelectorAll("#fItems .it").forEach(r=>{const n=r.querySelector(".pn").value.trim(),q=+r.querySelector(".pq").value||0,c=cat(n),lt=r.querySelector(".lt");
  if(!n){lt.textContent="";return}any=true;
  if(c){const h=r.dataset.u==="half",up=unitPriceOf(c,h),uc=unitCostOf(c,h);P+=up*q;C+=uc*q;const base=h?`${nf().format(q)} × ${money(up)} = ${money(up*q)}`:money(up*q);lt.textContent=IS_OWNER?`${base} · ${t("costS")} ${nf().format(r2(uc*q))}`:base}else{all=false;lt.textContent=t("unknownP")}});
 if(autoS&&any&&all)$("#fSub").value=r2(P);if(autoC&&any&&all)$("#fCost").value=r2(C);
 const total=num("#fSub")-num("#fDisc")+num("#fFee"),pr=total-num("#fCost");
 $("#fTotal").textContent=any||$("#fSub").value?money(total):"—";
 $("#fProfit").innerHTML=IS_OWNER&&(any||$("#fSub").value)?`${esc(t("netProfit"))}: <b class="${pr<0?"neg":"pos"}" style="font-size:13px;font-weight:600;display:inline">${esc(money(pr))}</b>`:"";
 if(payState==="paid")$("#fPaid").value=r2(total);
}
$("#fSub").oninput=()=>{autoS=false;calcTotals()};$("#fCost").oninput=()=>{autoC=false;calcTotals()};$("#fDisc").oninput=calcTotals;$("#fFee").oninput=calcTotals;
function statSeg(){const v=$("#fStatus").value||"new";$("#fStat").innerHTML=STATUS.map(s=>`<button type="button" data-sv="${s}" class="${s===v?"s-"+s:""}" aria-pressed="${s===v}">${t("st_"+s)}</button>`).join("")}
$("#fStat").addEventListener("click",e=>{const b=e.target.closest("[data-sv]");if(!b)return;$("#fStatus").value=b.dataset.sv;statSeg()});
function delSeg(){const v=$("#fDel").value,td=today();
 $("#fDelQuick").innerHTML=[["todayW",td],["tomorrow",addD(td,1)],["afterTom",addD(td,2)]].map(([k,d])=>`<button type="button" data-dd="${d}" aria-pressed="${v===d}">${esc(t(k))}</button>`).join("");
 $("#fDelTxt").textContent=v?pd(v).toLocaleDateString(loc(),{weekday:"long",day:"numeric",month:"long"}):""}
$("#fDelQuick").addEventListener("click",e=>{const b=e.target.closest("[data-dd]");if(!b)return;$("#fDel").value=b.dataset.dd;delSeg()});
$("#fDel").addEventListener("change",delSeg);$("#fDel").addEventListener("input",delSeg);
let odPrev="";
function dateSeg(){const v=$("#fDate").value,td=today();odPrev=v;
 $("#fDateQuick").innerHTML=[["todayW",td],["yesterday",addD(td,-1)]].map(([k,d])=>`<button type="button" data-od="${d}" aria-pressed="${v===d}">${esc(t(k))}</button>`).join("");
 $("#fDateTxt").textContent=v?pd(v).toLocaleDateString(loc(),{weekday:"long",day:"numeric",month:"long"}):"";$("#fDel").min=v||""}
function setODate(v){const prev=odPrev;$("#fDate").value=v;if(v&&(!$("#fDel").value||$("#fDel").value<v||$("#fDel").value===prev&&prev))$("#fDel").value=v;dateSeg();delSeg()}
$("#fDateQuick").addEventListener("click",e=>{const b=e.target.closest("[data-od]");if(b)setODate(b.dataset.od)});
$("#fDate").addEventListener("change",()=>setODate($("#fDate").value));
function paySeg(){$("#fPay").innerHTML=PAY.map(p=>`<button type="button" data-p="${p}" aria-pressed="${payState===p}">${t("pay_"+p)}</button>`).join("");$("#paidRow").hidden=payState==="unpaid";$("#fPaid").closest("label").hidden=payState!=="deposit"}
$("#fPay").addEventListener("click",e=>{const b=e.target.closest("[data-p]");if(!b)return;payState=b.dataset.p;paySeg();calcTotals();if(payState==="deposit")$("#fPaid").focus()});
function custHint(){const n=norm($("#fName").value),d=digits($("#fPhone").value);let c=null;
 CUST.forEach(x=>{if(c)return;if((d.length>=7&&digits(x.phone)===d)||(n&&norm(x.name)===n))c=x});
 const h=$("#fHint");if(!c||editing){h.hidden=true;return c}
 h.hidden=false;h.textContent=t("retHint",{n:c.count,d:fdate(c.last)})+(c.notes?" · "+c.notes:"");return c}
function fillFromCust(c){if(!c)return;if(!$("#fName").value.trim())$("#fName").value=c.name||"";if(!$("#fPhone").value.trim())$("#fPhone").value=c.phone||"";if(!$("#fAddr").value.trim())$("#fAddr").value=c.address||"";if(!$("#fArea").value.trim())$("#fArea").value=c.area||"";if(!$("#fSrc").value)$("#fSrc").value=c.source||""}
$("#fName").addEventListener("change",()=>fillFromCust(custHint()));
$("#fPhone").addEventListener("change",()=>fillFromCust(custHint()));
function openOrder(o,c){
 editing=o||null;$("#ofTitle").textContent=o?t("editOrder")+" · "+o.id:t("newOrder");
 const v=(id,x)=>$(id).value=x??"";
 v("#fName",o?.customer);v("#fPhone",o?.phone);v("#fAddr",o?.address);v("#fArea",o?.area);v("#fSrc",o?.source||"");
 v("#fSub",o?(o.subtotal??o.price):"");v("#fCost",o?o.cost:"");v("#fDisc",o?.discount||"");v("#fFee",o?.deliveryFee||"");
 v("#fDate",o?.date||today());v("#fDel",o?ddate(o):today());v("#fStatus",o?ost(o):"new");v("#fNotes",o?.notes);v("#fPaid",o?.paid||"");v("#fMethod",o?.method||"cash");
 payState=o?opay(o):"unpaid";paySeg();statSeg();dateSeg();delSeg();
 const box=$("#fItems");box.innerHTML="";(o?.items?.length?o.items:[{name:"",qty:1}]).forEach(i=>box.append(itemRow(i.name,i.qty,i.unit)));
 $("#fErr").textContent="";dO.querySelectorAll("[aria-invalid]").forEach(e=>e.removeAttribute("aria-invalid"));
 $("#fMore").open=!!(o&&(o.discount||o.deliveryFee||o.notes||o.area));
 /* editing: keep the price automatic if it still equals the sum of its lines (nobody typed it by hand) */
 const lineSum=o&&(o.items||[]).length&&o.items.every(i=>i.unitPrice!=null)?r2(o.items.reduce((s,i)=>s+(+i.unitPrice)*(+i.qty||0),0)):null;
 autoS=!o||(lineSum!=null&&Math.abs(lineSum-(+(o.subtotal??o.price)||0))<0.01);autoC=!o||!costManual[o.id];quick();fillFromCust(c);custHint();calcTotals();
 if(dO.open)dO.close();dO.showModal();if(!isMob())setTimeout(()=>$("#fName").focus(),30);
}
document.querySelectorAll("dialog [data-close]").forEach(b=>b.onclick=()=>b.closest("dialog").close());
document.querySelectorAll("dialog").forEach(d=>d.addEventListener("click",e=>{if(e.target===d)d.close()}));
document.addEventListener("keydown",e=>{if((e.key==="n"||e.key==="N"||e.key==="ى")&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!document.querySelector("dialog[open]")&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||"")){e.preventDefault();openOrder()}});
const clean=o=>{const{id,_k,...r}=o;return r};
$("#orderForm").addEventListener("submit",async ev=>{ev.preventDefault();
 const name=$("#fName").value.trim(),addr=$("#fAddr").value.trim(),phone=toLat($("#fPhone").value).replace(/[\s\-()]/g,""),phoneBad=phone!==""&&!/^\+?\d{7,15}$/.test(phone);
 const rows=[...document.querySelectorAll("#fItems .it")];let qtyBad=false,halfBad=false;
 const items=rows.map(r=>{const n=r.querySelector(".pn").value.trim(),qv=toLat(r.querySelector(".pq").value),qn=Number(qv);const h=r.dataset.u==="half";if(n&&h&&isFinite(qn)&&qn>0&&!Number.isInteger(qn))halfBad=true;const bad=n&&!(qv!==""&&isFinite(qn)&&qn>0&&(!h||Number.isInteger(qn)));r.querySelector(".pq").setAttribute("aria-invalid",!!bad);if(bad)qtyBad=true;const c=cat(n),it={name:n,qty:Math.round(qn*1000)/1000};if(h)it.unit="half";if(c){it.unitPrice=unitPriceOf(c,h);it.unitCost=unitCostOf(c,h)}return it}).filter(i=>i.name);
 const sub=num("#fSub"),disc=num("#fDisc"),fee=num("#fFee"),cost=IS_OWNER?num("#fCost"):0,total=r2(sub-disc+fee),paid=num("#fPaid");
 const reqBad=!name||!addr||!items.length,numBad=![sub,disc,fee,cost].every(isFinite)||!(sub>0)||disc<0||fee<0||cost<0||disc>=sub||!(total>0)||(IS_OWNER&&$("#fCost").value==="");
 const paidBad=payState==="deposit"&&!(isFinite(paid)&&paid>0&&paid<total);
 $("#fName").setAttribute("aria-invalid",!name);$("#fAddr").setAttribute("aria-invalid",!addr);$("#fPhone").setAttribute("aria-invalid",phoneBad);rows[0]?.querySelector(".pn").setAttribute("aria-invalid",!items.length);
 $("#fSub").setAttribute("aria-invalid",!(sub>0));$("#fCost").setAttribute("aria-invalid",IS_OWNER&&($("#fCost").value===""||cost<0));$("#fPaid").setAttribute("aria-invalid",paidBad);
 if(numBad&&!reqBad)$("#fMore").open=true;
 const dateBad=!!($("#fDel").value&&$("#fDate").value&&$("#fDel").value<$("#fDate").value);
 if(reqBad||phoneBad||qtyBad||numBad||paidBad||dateBad){$("#fErr").textContent=reqBad?t("eReq"):phoneBad?t("ePhone"):qtyBad?t(halfBad?"eHalf":"eQty"):numBad?t("eNum"):paidBad?t("ePaid"):t("eDates");$("#fErr").scrollIntoView({block:"nearest"});return}
 $("#fSave").disabled=true;
 const now=new Date().toISOString();
 const body={customer:name,phone,address:addr,area:$("#fArea").value.trim(),source:$("#fSrc").value,items,subtotal:r2(sub),discount:r2(disc),deliveryFee:r2(fee),price:total,cost:r2(cost),profit:r2(total-cost),
  date:$("#fDate").value||today(),deliveryDate:$("#fDel").value||$("#fDate").value||today(),status:$("#fStatus").value||"new",pay:payState,paid:payState==="paid"?total:payState==="deposit"?r2(paid):0,method:payState==="unpaid"?"":$("#fMethod").value,notes:$("#fNotes").value.trim(),updatedAt:now};
 let id,ok,saved;
 if(editing){id=editing.id;saved={...body,num:editing.num,createdAt:editing.createdAt,createdByStaff:editing.createdByStaff};ok=await updateOrder(id,saved)}
 else{saved={...body};id=await insertOrder(saved);ok=!!id;if(ok){saved.id=id;saved.createdByStaff=me?.id}}
 if(ok&&IS_OWNER)await saveCost(id,r2(cost),!autoC);
 $("#fSave").disabled=false;if(!ok)return;
 toast(editing?t("updated",{id}):t("saved",{id}));dO.close();const wasEdit=!!editing;editing=null;render();
 if(!wasEdit&&saved.phone){buildCustomers();const o=orders.find(x=>x.id===id)||{...saved,id};openView(o)}
});

/* ================= view / delete ================= */
const dV=$("#dView");
async function openView(o){viewing=o;$("#vTitle").textContent=o.id;const p=profit(o),c=custOf(o);
 const first=(o.customer||"").split(" ")[0];
 const waBtns=o.phone?["confirm","ready","out",due(o)>0?"remind":"thanks"].map(k=>`<a class="btn ${k===autoKind(o)?"wa":"ghost"}" href="${esc(waLink(o.phone,waMsg(k,o)))}" target="_blank" rel="noopener">${k===autoKind(o)?ICO.w+" ":""}${t({confirm:"waConfirm",ready:"waReady",out:"waOut",remind:"waRemind",thanks:"waThanks"}[k])}</a>`).join(""):"";
 $("#vBody").innerHTML=`<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:12px">${stSel(o)}${payB(o)}</div>
 <dl class="dl"><dt>${t("custS")}</dt><dd><button class="link" style="padding:0;min-height:0" data-cust="${esc(o._k||"")}">${esc(o.customer)}</button>${c&&c.count>1?` <span class="small" style="display:inline">· ${c.count} ${t("ordersN")}</span>`:""}</dd>
 ${o.phone?`<dt>${t("phone")}</dt><dd><span class="num" dir="ltr">${esc(o.phone)}</span> · <a href="tel:${esc(digits(o.phone))}" style="color:var(--org)">${t("call")}</a></dd>`:""}
 <dt>${t("addr")}</dt><dd>${esc([o.area,o.address].filter(Boolean).join(" · "))}</dd><dt>${t("odate")}</dt><dd>${esc(fdate(o.date))}</dd><dt>${t("ddate")}</dt><dd>${esc(fdate(ddate(o)))}</dd>${o.source?`<dt>${t("source")}</dt><dd>${esc(t("src_"+o.source))}</dd>`:""}${o.notes?`<dt>${t("notes")}</dt><dd>${esc(o.notes)}</dd>`:""}</dl>
 <table class="lines"><thead><tr><th>${t("products")}</th><th class="r">${t("qty")}</th><th class="r">${t("total")}</th></tr></thead><tbody>${(o.items||[]).map(i=>`<tr style="cursor:default"><td>${esc(i.name)}</td><td class="r num">${esc(qtyLabel(i))}</td><td class="r num">${i.unitPrice!=null?esc(money(i.unitPrice*i.qty)):""}</td></tr>`).join("")}</tbody></table>
 <dl class="dl">${o.discount?`<dt>${t("discount")}</dt><dd class="num">- ${esc(money(o.discount))}</dd>`:""}${o.deliveryFee?`<dt>${t("fee")}</dt><dd class="num">${esc(money(o.deliveryFee))}</dd>`:""}<dt>${t("total")}</dt><dd class="num" style="font:600 18px Rubik,sans-serif">${esc(money(o.price))}</dd>${IS_OWNER?`<dt>${t("costS")}</dt><dd class="num">${esc(money(o.cost))}</dd><dt>${t("netProfit")}</dt><dd class="num ${p<0?"neg":"pos"}">${esc(money(p))} (${esc(nf().format(o.price?Math.round(p/o.price*1000)/10:0))}%)</dd>`:""}
 ${opay(o)!=="unpaid"?`<dt>${t("payT")}</dt><dd>${esc(money(paidAmt(o)))}${o.method?" · "+esc(t("pm_"+o.method)):""}</dd>`:""}${due(o)>0?`<dt>${t("remaining")}</dt><dd class="num neg">${esc(money(due(o)))}</dd>`:""}</dl>
 ${waBtns?`<h3 style="font-size:15px;margin:16px 0 4px">${t("waT")}</h3><div class="wrow">${waBtns}</div>`:""}
 <p class="small" id="vAudit" style="margin-top:12px"></p>`;
 if(!dV.open)dV.showModal();
 {const ts=v=>new Date(v).toLocaleString(loc(),{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"});
  let nm=()=>"";const cs=o.createdByStaff?staffName(o.createdByStaff):"",us=o.updatedByStaff?staffName(o.updatedByStaff):"";
  
  const cn=cs||nm(o.createdBy),un=us||nm(o.updatedBy);
  const el=$("#vAudit");if(el&&viewing===o)el.innerHTML=[cn?`${esc(t("createdBy"))}: <bdi>${esc(cn)}</bdi>${o.createdAt?` · <bdi>${esc(ts(o.createdAt))}</bdi>`:""}`:"",un&&o.updatedAt&&o.updatedAt!==o.createdAt?`${esc(t("updatedBy"))}: <bdi>${esc(un)}</bdi> · <bdi>${esc(ts(o.updatedAt))}</bdi>`:""].filter(Boolean).join("<br>")}
}
dV.addEventListener("click",e=>{const c=e.target.closest("[data-cust]");if(c&&c.dataset.cust){dV.close();openCust(c.dataset.cust)}});
$("#vEdit").onclick=()=>{dV.close();openOrder(viewing)};
$("#vDel").onclick=()=>{dV.close();askDel(viewing)};
function askDel(o){confirmBox(t("delOrderSoft",{id:o.id,n:o.customer}),async()=>{if(await setTrashed(o.id,true)){render();toast(t("movedTrash"),t("undo"),async()=>{if(await setTrashed(o.id,false)){render();toast(t("restored",{id:o.id}))}})}},t("delete"))}
/* ---- trash (owners) ---- */
function renderTrash(){const el=$("#trashList");
 if(!loadedO){el.innerHTML=`<p class="empty">${t("loading")}</p>`;return}
 if(!trash.length){el.innerHTML=`<div class="empty"><b>${esc(t("emptyTrash"))}</b></div>`;return}
 const ts=v=>v?new Date(v).toLocaleString(loc(),{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"}):"";
 const GR=rangeOf(G),tl=trash.filter(o=>G.k==="all"||inR(o.deletedAt?ymd(new Date(o.deletedAt)):o.date,GR));
 if(!tl.length){el.innerHTML=`<div class="empty"><b>${esc(t("noInPeriod"))}</b></div>`+allBtn();return}
 el.innerHTML=[...tl].sort((a,b)=>(b.deletedAt||"").localeCompare(a.deletedAt||"")).map(o=>`<div class="kv" style="padding:12px 0;border-bottom:1px solid var(--line);align-items:center;gap:12px;flex-wrap:wrap"><span style="min-width:0"><span class="oid">${esc(o.id)}</span> · <b>${esc(o.customer)}</b> · <span class="num">${esc(money(o.price))}</span><span class="small">${esc(itemsText(o))}</span><span class="small">${esc(t("deletedOn"))}: <bdi>${esc(ts(o.deletedAt))}</bdi>${o.deletedBy&&staffName(o.deletedBy)?` · ${esc(t("by"))} <bdi>${esc(staffName(o.deletedBy))}</bdi>`:""}</span></span><span style="display:flex;gap:6px"><button class="btn pri" data-restore="${esc(o.id)}">${t("restore")}</button><button class="btn ghost" style="color:var(--bad)" data-purge="${esc(o.id)}">${t("delForever")}</button></span></div>`).join("")}
document.addEventListener("click",async e=>{const r=e.target.closest("[data-restore]"),p=e.target.closest("[data-purge]");if((!r&&!p)||!IS_OWNER)return;
 if(r){r.disabled=true;if(await setTrashed(r.dataset.restore,false)){toast(t("restored",{id:r.dataset.restore}));render()}else r.disabled=false;return}
 const id=p.dataset.purge;confirmBox(t("delForeverQ",{id}),async()=>{if(await dbDo(sb.from("orders").delete().eq("id",id))){dropOrder(id);toast(t("deleted"));render()}},t("delForever"))});
const dC=$("#dConfirm");
function confirmBox(msg,fn,yes){$("#cMsg").textContent=msg;$("#cYes").textContent=yes||t("yesDel");confirmFn=fn;dC.showModal()}
$("#cYes").onclick=async()=>{const f=confirmFn;confirmFn=null;dC.close();if(f)await f()};

/* ================= export ================= */
let xlsxP=null;
function loadXlsx(){if(window.XLSX)return Promise.resolve();if(!xlsxP)xlsxP=new Promise((res,rej)=>{const s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";s.onload=res;s.onerror=()=>{xlsxP=null;rej()};document.head.append(s)});return xlsxP}
/* Every export asks first: customers only, orders only, or both (one workbook, two sheets). */
const dX=$("#dExport");let exportFrom="orders";
const exportOrders=()=>exportFrom==="orders"?filteredOrders():[...orders].sort(byDate);
const exportCusts=()=>[...CUST.values()].filter(c=>c.count>0).sort((a,b)=>b.spent-a.spent);
document.addEventListener("click",e=>{const b=e.target.closest("[data-export]");if(!b||!IS_OWNER)return;exportFrom=b.dataset.export;
 const no=exportOrders().length,nc=exportCusts().length;
 $("#xOrdN").textContent=`${nf().format(no)} ${t("ordersN")}`+(exportFrom==="orders"&&no!==orders.length?` · ${t("xFiltered")}`:"");
 $("#xCustN").textContent=`${nf().format(nc)} ${t("xCustUnit")}`;$("#xBothN").textContent=`${nf().format(no)} ${t("ordersN")} + ${nf().format(nc)} ${t("xCustUnit")}`;
 dX.showModal()});
const orderRows=l=>l.map(o=>({[t("oid")]:o.id,[t("odate")]:o.date,[t("ddate")]:ddate(o),[t("custS")]:o.customer,[t("phone")]:o.phone||"",[t("area")]:o.area||"",[t("addr")]:o.address,[t("products")]:itemsText(o),[t("subtotal")]:o.subtotal??o.price,[t("discount")]:o.discount||0,[t("fee")]:o.deliveryFee||0,[t("total")]:o.price,[t("costS")]:o.cost,[t("netProfit")]:r2(profit(o)),[t("statusT")]:t("st_"+ost(o)),[t("payT")]:t("pay_"+opay(o)),[t("remaining")]:r2(due(o)),[t("source")]:o.source?t("src_"+o.source):"",[t("notes")]:o.notes||"",[t("createdBy")]:o.createdByStaff?staffName(o.createdByStaff):""}));
const custRows=l=>l.map(c=>({[t("custS")]:c.name,[t("phone")]:c.phone||"",[t("area")]:c.area||"",[t("addr")]:c.address||"",[t("ordersN")]:c.count,[t("spent")]:r2(c.spent),[t("netProfit")]:r2(c.profit),[t("firstO")]:c.first,[t("lastO")]:c.last,[t("fav")]:c.fav,[t("source")]:c.source?t("src_"+c.source):"",[t("cNotes")]:c.notes}));
dX.addEventListener("click",async e=>{const b=e.target.closest("[data-xkind]");if(!b)return;const kind=b.dataset.xkind;
 dX.querySelectorAll("[data-xkind]").forEach(x=>x.disabled=true);
 try{await loadXlsx();const X=window.XLSX,wb=X.utils.book_new();
  if(kind!=="cust")X.utils.book_append_sheet(wb,X.utils.json_to_sheet(orderRows(exportOrders())),lang==="ar"?"الطلبات":"Orders");
  if(kind!=="orders")X.utils.book_append_sheet(wb,X.utils.json_to_sheet(custRows(exportCusts())),lang==="ar"?"العملاء":"Customers");
  if(lang==="ar")wb.Workbook={Views:[{RTL:true}]};
  const out=X.write(wb,{bookType:"xlsx",type:"array"}),name={orders:"orders",cust:"customers",both:"orders-and-customers"}[kind];
  const url=URL.createObjectURL(new Blob([out],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}));const a=document.createElement("a");a.href=url;a.download=`${name}-${today()}.xlsx`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);
  dX.close();toast(t("exported"));
 }catch(err){console.error(err);toast(t("expFail"))}finally{dX.querySelectorAll("[data-xkind]").forEach(x=>x.disabled=false)}});

/* ================= toast & errors ================= */
let tt;function toast(m,act,fn){const e=$("#toast");e.textContent=m;if(act){const b=document.createElement("button");b.type="button";b.className="tact";b.textContent=act;b.onclick=()=>{e.classList.remove("on");fn()};e.append(b)}e.classList.toggle("act",!!act);e.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>e.classList.remove("on"),act?6000:2800)}
function errMsg(err){const m=String(err?.message||err||"");
 if(/Invalid login credentials/i.test(m))return t("eCreds");
 if(/already registered|already exists|duplicate key.*phone/i.test(m))return t("eExists");
 if(/rate limit|too many/i.test(m))return t("eRate");
 if(/Failed to fetch|NetworkError|network/i.test(m))return t("eNet");
 if(/row-level security|permission denied/i.test(m))return t("noWrite");
 return t("writeFail")}
/* run a Supabase query; on error show it and return false */
async function dbDo(q){try{const{data,error}=await q;if(error)throw error;return data??true}catch(e){const m=errMsg(e);toast(m);if(dO.open)$("#fErr").textContent=m;console.error(e);return false}}

/* ================= sync status ================= */
let syncState="loading";
function setSync(){$("#sync").innerHTML=syncState==="ok"?`<i class="sdot ok"></i>${esc(t("synced"))}`:syncState==="loading"?esc(t("loading")):syncState==="slow"?`<i class="sdot bad"></i>${esc(t("syncBad"))}`:"";
 const n=$("#dbNote");n.hidden=syncState!=="slow";n.textContent=syncState==="slow"?t("slow"):""}

/* ================= mapping between the database and the app ================= */
const fromDb=o=>({id:o.id,num:o.num,customer:o.customer,phone:o.phone||"",address:o.address,area:o.area||"",source:o.source||"",items:Array.isArray(o.items)?o.items:[],
 subtotal:+o.subtotal||0,discount:+o.discount||0,deliveryFee:+o.delivery_fee||0,price:+o.price||0,cost:+(orderCosts[o.id]??0),
 date:o.order_date,deliveryDate:o.delivery_date||"",status:o.status,pay:o.pay,paid:+o.paid||0,method:o.method||"",notes:o.notes||"",
 createdAt:o.created_at,createdByStaff:o.created_by,updatedAt:o.updated_at,updatedByStaff:o.updated_by,deletedAt:o.deleted_at||null,deletedBy:o.deleted_by||null});
/* put one order row (from a write or a live update) where it belongs: the list or the trash */
function applyOrderRow(row){const o=fromDb(row);orders=orders.filter(x=>x.id!==o.id);trash=trash.filter(x=>x.id!==o.id);(o.deletedAt?trash:orders).push(o);return o}
function dropOrder(id){orders=orders.filter(x=>x.id!==id);trash=trash.filter(x=>x.id!==id)}
const toDb=d=>({customer:d.customer,phone:d.phone||null,address:d.address,area:d.area||null,source:d.source||null,
 items:(d.items||[]).map(i=>{const x={name:i.name,qty:+i.qty};if(isHalf(i))x.unit="half";if(i.unitPrice!=null)x.unitPrice=+i.unitPrice;return x}),
 subtotal:r2(d.subtotal??d.price),discount:r2(d.discount),delivery_fee:r2(d.deliveryFee),price:r2(d.price),order_date:d.date||today(),
 delivery_date:d.deliveryDate||null,status:d.status||"new",pay:d.pay||"unpaid",paid:r2(d.paid),method:d.method||null,notes:d.notes||null});
const expFromDb=e=>({id:e.id,desc:e.description,amount:+e.amount,date:e.expense_date,createdAt:e.created_at,createdByStaff:e.created_by});

/* ================= writes ================= */
async function insertOrder(d){const r=await dbDo(sb.from("orders").insert(toDb(d)).select().single());if(!r)return null;applyOrderRow(r);return r.id}
async function updateOrder(id,d){const r=await dbDo(sb.from("orders").update(toDb(d)).eq("id",id).select().single());if(!r)return false;applyOrderRow(r);return true}
async function setTrashed(id,on){const r=await dbDo(sb.from("orders").update({deleted_at:on?new Date().toISOString():null}).eq("id",id).select().single());if(!r)return false;applyOrderRow(r);return true}
async function saveCost(id,cost,manual){const r=await dbDo(sb.from("order_costs").upsert({order_id:id,cost:r2(cost),manual}));if(r){orderCosts[id]=r2(cost);costManual[id]=!!manual;orders.forEach(o=>{if(o.id===id)o.cost=r2(cost)})}return!!r}
async function saveCatalog(list){
 const old=new Map(catalog.map(c=>[c.id,c])),keep=new Set();
 for(const[i,c]of list.entries()){
  const row={name:c.name,price:r2(c.price),sort:i+1};
  let id=c.id&&old.has(c.id)?c.id:null;
  const r=id?await dbDo(sb.from("products").update(row).eq("id",id).select().single()):await dbDo(sb.from("products").insert(row).select().single());
  if(!r)return false;id=r.id;keep.add(id);
  if(!await dbDo(sb.from("product_costs").upsert({product_id:id,cost:r2(c.cost)})))return false}
 const gone=[...old.keys()].filter(id=>!keep.has(id));
 if(gone.length&&!await dbDo(sb.from("products").delete().in("id",gone)))return false;
 return true}

/* ================= loading ================= */
async function dq(table,build){const{data,error}=await build(sb.from(table));if(error)throw error;return data}
async function loadOrders(){
 if(IS_OWNER){const cs=await dq("order_costs",x=>x.select("order_id,cost,manual"));orderCosts=Object.fromEntries(cs.map(c=>[c.order_id,+c.cost]));costManual=Object.fromEntries(cs.map(c=>[c.order_id,!!c.manual]))}
 const rows=[];for(let from=0;;from+=1000){const part=await dq("orders",x=>x.select("*").order("num").range(from,from+999));rows.push(...part);if(part.length<1000)break}
 const all=rows.map(fromDb);orders=all.filter(o=>!o.deletedAt);trash=all.filter(o=>o.deletedAt);loadedO=true}
async function loadProducts(){
 const ps=await dq("products",x=>x.select("id,name,price,sort").order("sort"));
 let costs={};if(IS_OWNER){const cs=await dq("product_costs",x=>x.select("product_id,cost"));costs=Object.fromEntries(cs.map(c=>[c.product_id,+c.cost]))}
 catalog=ps.map(p=>({id:p.id,name:p.name,price:+p.price,cost:costs[p.id]??0}));loadedC=true;if(view!=="prod")pDraft=null;quick()}
async function loadExpenses(){if(!IS_OWNER){expenses=[];loadedE=true;return}expenses=(await dq("expenses",x=>x.select("*").order("expense_date"))).map(expFromDb);loadedE=true}
async function loadNotes(){const ns=await dq("customer_notes",x=>x.select("key,name,notes,source"));custDocs=Object.fromEntries(ns.map(n=>[n.key,{notes:n.notes||"",source:n.source||"",name:n.name}]))}
async function loadProfiles(){const ps=await dq("profiles",x=>x.select("*").order("created_at"));profiles=Object.fromEntries(ps.map(p=>[p.id,p]));if(me&&profiles[me.id])me=profiles[me.id]}
const LOADERS={orders:loadOrders,order_costs:loadOrders,products:loadProducts,product_costs:loadProducts,expenses:loadExpenses,customer_notes:loadNotes,profiles:loadProfiles};
const pending=new Set();let reloadT=null;
function reloadSoon(table){pending.add(table);clearTimeout(reloadT);reloadT=setTimeout(async()=>{const ts=[...pending];pending.clear();
 const fns=new Set(ts.map(x=>LOADERS[x]).filter(Boolean));
 try{await Promise.all([...fns].map(f=>f()));syncState="ok"}catch(e){console.error(e);syncState="slow"}
 setSync();renderMe();if(!(dO.open&&view==="prod"))render()},350)}
async function loadAll(){
 syncState="loading";setSync();
 const slow=setTimeout(()=>{if(syncState==="loading"){syncState="slow";setSync()}},10000);
 try{await loadProfiles();await Promise.all([loadProducts(),loadOrders(),loadExpenses(),loadNotes()]);syncState="ok"}
 catch(e){console.error(e);syncState="slow";loadedO=loadedE=loadedC=true}
 clearTimeout(slow);setSync();renderMe();render()}
let channel=null,renderT=null,wasDown=false;
const renderSoon=()=>{clearTimeout(renderT);renderT=setTimeout(()=>{renderMe();if(!(dO.open&&view==="prod"))render()},200)};
/* Live updates carry only the row that changed, so an edit on one device costs the others a few hundred bytes. */
function subscribe(){if(channel)sb.removeChannel(channel);
 channel=sb.channel("crm-changes");
 const on=(tb,f)=>channel.on("postgres_changes",{event:"*",schema:"public",table:tb},p=>{try{f(p)}catch(e){console.error(e);reloadSoon(tb)}renderSoon()});
 on("orders",p=>{if(p.eventType==="DELETE")dropOrder(p.old?.id);else applyOrderRow(p.new)});
 on("order_costs",p=>{if(p.eventType==="DELETE")return;const r=p.new;orderCosts[r.order_id]=+r.cost;costManual[r.order_id]=!!r.manual;[...orders,...trash].forEach(o=>{if(o.id===r.order_id)o.cost=+r.cost})});
 on("expenses",p=>{if(p.eventType==="DELETE"){expenses=expenses.filter(e=>e.id!==p.old?.id);return}const e=expFromDb(p.new);expenses=expenses.filter(x=>x.id!==e.id);expenses.push(e)});
 on("customer_notes",p=>{if(p.eventType==="DELETE"){delete custDocs[p.old?.key];return}const n=p.new;custDocs[n.key]={notes:n.notes||"",source:n.source||"",name:n.name}});
 ["products","product_costs","profiles"].forEach(tb=>channel.on("postgres_changes",{event:"*",schema:"public",table:tb},()=>reloadSoon(tb)));
 channel.subscribe(st=>{if(st==="SUBSCRIBED"){if(wasDown){wasDown=false;loadAll()}}else if(["CHANNEL_ERROR","TIMED_OUT","CLOSED"].includes(st))wasDown=true})}
/* After the device slept a long time, live updates may have been missed: load once again. */
let hiddenAt=0;document.addEventListener("visibilitychange",()=>{if(document.hidden){hiddenAt=Date.now();return}if(me&&IS_OWNER!==null&&hiddenAt&&Date.now()-hiddenAt>10*60*1000&&entered)loadAll()});

/* ================= people ================= */
const fullName=p=>p?`${p.first_name||""} ${p.last_name||""}`.trim():"";
const staffName=id=>fullName(profiles[id]);
const initials=n=>n.split(" ").filter(Boolean).slice(0,2).map(w=>w[0]).join("")||"؟";
function renderMe(){const n=fullName(me);$("#me").hidden=!me;$("#meName").textContent=n;$("#meAv").textContent=initials(n);$("#moreMe").textContent=n;$("#moreAv").textContent=initials(n);
 const pend=Object.values(profiles).filter(p=>p.status==="pending").length;document.querySelectorAll("[data-pend]").forEach(b=>{b.textContent=pend||"";b.hidden=!pend||!IS_OWNER})}
function renderTeam(){
 const all=Object.values(profiles),pend=all.filter(p=>p.status==="pending"),mem=all.filter(p=>p.status!=="pending");
 const row=(p,acts)=>`<div class="kv" style="padding:12px 0;border-bottom:1px solid var(--line);align-items:center;gap:12px;flex-wrap:wrap"><span style="display:flex;gap:12px;align-items:center;min-width:0"><span class="av">${esc(initials(fullName(p)))}</span><span><b>${esc(fullName(p))}</b> ${p.id===me?.id?`<span class="small" style="display:inline">${t("you")}</span>`:""}<span class="ph num">${esc(p.phone)}</span></span></span><span style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">${acts}</span></div>`;
 $("#pendList").innerHTML=pend.length?pend.map(p=>row(p,`<button class="btn pri" data-approve="${esc(p.id)}">${t("approve")}</button><button class="btn ghost" data-reject="${esc(p.id)}">${t("reject")}</button>`)).join(""):`<p class="sub">${t("noPend")}</p>`;
 $("#memList").innerHTML=mem.map(p=>row(p,p.id===me?.id?`<span class="b s-new">${t("role_"+p.role)}</span>`:
  `${p.status==="approved"?`<select class="st s-${p.role==="owner"?"done":"new"}" data-role="${esc(p.id)}" aria-label="role">${["staff","owner"].map(r=>`<option value="${r}" ${r===p.role?"selected":""}>${t("role_"+r)}</option>`).join("")}</select><button class="btn ghost" data-reject="${esc(p.id)}">${t("suspend")}</button>`:`<span class="b s-cancel">${t("st_rejected")}</span><button class="btn ghost" data-approve="${esc(p.id)}">${t("reactivate")}</button>`}`)).join("");
}
document.addEventListener("click",async e=>{const a=e.target.closest("[data-approve],[data-reject]");if(!a||!IS_OWNER)return;
 const id=a.dataset.approve||a.dataset.reject,status=a.dataset.approve?"approved":"rejected";a.disabled=true;
 const r=await dbDo(sb.from("profiles").update({status}).eq("id",id));a.disabled=false;
 if(r){profiles[id]={...profiles[id],status};if(status==="approved")toast(t("approved",{n:fullName(profiles[id])}));renderMe();renderTeam()}});
document.addEventListener("change",async e=>{const s=e.target.closest("[data-role]");if(!s||!IS_OWNER)return;const id=s.dataset.role,role=s.value;
 const r=await dbDo(sb.from("profiles").update({role}).eq("id",id));if(r){profiles[id]={...profiles[id],role};toast(t("roleSaved"))}renderTeam()});

/* ================= sign-in, sign-up, approval ================= */
const CFG=window.CRM_CONFIG||{};
const configured=/^https:\/\/.+/.test(CFG.SUPABASE_URL||"")&&(CFG.SUPABASE_ANON_KEY||"").length>20&&!/YOUR-/.test(CFG.SUPABASE_URL+CFG.SUPABASE_ANON_KEY);
const remember=()=>{try{return localStorage.getItem("crm-remember")!=="0"}catch(e){return true}};
const authStorage={getItem:k=>{try{return localStorage.getItem(k)??sessionStorage.getItem(k)}catch(e){return null}},
 setItem:(k,v)=>{try{(remember()?localStorage:sessionStorage).setItem(k,v);(remember()?sessionStorage:localStorage).removeItem(k)}catch(e){}},
 removeItem:k=>{try{localStorage.removeItem(k);sessionStorage.removeItem(k)}catch(e){}}};
const normPhone=p=>{let d=digits(p);if(d.startsWith("0020"))d=d.slice(4);else if(d.startsWith("20")&&d.length===12)d=d.slice(2);if(d.length===10&&d.startsWith("1"))d="0"+d;return d};
const phoneEmail=d=>`p${d}@${CFG.LOGIN_EMAIL_DOMAIN||"staff.sweets-crm.app"}`;
function screen(name){["auth","pending","setup"].forEach(x=>$("#s-"+x).hidden=x!==name);$("#gate").hidden=!name;document.body.classList.toggle("locked",!!name)}
function authTab(tab){document.querySelectorAll("[data-tab]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.tab===tab));$("#lgForm").hidden=tab!=="in";$("#suForm").hidden=tab!=="up";$("#lgErr").textContent=$("#suErr").textContent=""}
function renderAuthTexts(){$("#lgRem").checked=remember();
 if(me&&me.status==="rejected"){$("#pT").textContent=t("rejT");$("#pS").textContent=t("rejS")}else{$("#pT").textContent=t("pendT");$("#pS").textContent=t("pendS")}}
document.addEventListener("click",e=>{const b=e.target.closest("[data-tab]");if(b)authTab(b.dataset.tab)});
const busyBtn=(f,on)=>{const b=f.querySelector("button[type=submit],button:not([type])");if(b)b.disabled=on};
$("#lgForm").addEventListener("submit",async e=>{e.preventDefault();const f=e.target,d=normPhone($("#lgP").value),pw=$("#lgPw").value;
 try{localStorage.setItem("crm-remember",$("#lgRem").checked?"1":"0")}catch(x){}
 if(!/^01[0125]\d{8}$/.test(d)){$("#lgErr").textContent=t("eLgPhone");return}
 if(!pw){$("#lgErr").textContent=t("ePass");return}
 busyBtn(f,true);const{error}=await sb.auth.signInWithPassword({email:phoneEmail(d),password:pw}).catch(x=>({error:x}));busyBtn(f,false);
 if(error){$("#lgErr").textContent=errMsg(error);return}
 $("#lgPw").value="";});
$("#suForm").addEventListener("submit",async e=>{e.preventDefault();const f=e.target;
 const first=$("#suF").value.trim().replace(/\s+/g," "),last=$("#suL").value.trim().replace(/\s+/g," "),d=normPhone($("#suP").value),pw=$("#suPw").value,pw2=$("#suPw2").value;
 const err=!first||!last?t("eLogin"):!/^01[0125]\d{8}$/.test(d)?t("eLgPhone"):pw.length<8?t("ePass"):pw!==pw2?t("ePass2"):"";
 if(err){$("#suErr").textContent=err;return}
 try{localStorage.setItem("crm-remember","1")}catch(x){}
 busyBtn(f,true);const{data,error}=await sb.auth.signUp({email:phoneEmail(d),password:pw,options:{data:{first_name:first,last_name:last,phone:d}}}).catch(x=>({error:x}));busyBtn(f,false);
 if(error){$("#suErr").textContent=errMsg(error);return}
 if(data?.user&&Array.isArray(data.user.identities)&&!data.user.identities.length){$("#suErr").textContent=t("eExists");return}
 if(!data?.session){const r=await sb.auth.signInWithPassword({email:phoneEmail(d),password:pw});if(r.error){$("#suErr").textContent=errMsg(r.error);return}}
 f.reset()});
document.addEventListener("click",async e=>{if(!e.target.closest("[data-logout]"))return;$("#dMore").open&&$("#dMore").close();await sb.auth.signOut().catch(()=>{});});
$("#pRefresh").onclick=()=>enter();
$("#meAv").addEventListener("click",()=>{if(isMob())$("#dMore").showModal()});

let pollT=null,entered=null;
async function enter(){
 clearTimeout(pollT);
 const{data:{session}}=await sb.auth.getSession();
 if(!session){me=null;IS_OWNER=false;entered=null;if(channel){sb.removeChannel(channel);channel=null}orders=[];expenses=[];catalog=[];profiles={};custDocs={};orderCosts={};loadedO=loadedE=loadedC=false;document.body.classList.remove("owner","staff");renderMe();screen("auth");return}
 let p=null;try{const r=await dq("profiles",x=>x.select("*").eq("id",session.user.id).maybeSingle());p=r}catch(e){console.error(e)}
 me=p||{id:session.user.id,first_name:"",last_name:"",status:"pending",role:"staff"};
 if(me.status!=="approved"){renderAuthTexts();screen("pending");renderMe();pollT=setTimeout(enter,15000);return}
 IS_OWNER=me.role==="owner";document.body.classList.toggle("owner",IS_OWNER);document.body.classList.toggle("staff",!IS_OWNER);
 screen(null);renderMe();
 if(entered!==me.id+me.role){entered=me.id+me.role;await loadAll();subscribe();applyLang();
  const h=location.hash.slice(1);if(["orders","cust","exp","prod","rep","team","trash"].includes(h))go(h);else go(view)}
}

/* ================= start ================= */
applyLang();
if(!configured||!window.supabase){screen("setup")}
else{
 sb=window.supabase.createClient(CFG.SUPABASE_URL,CFG.SUPABASE_ANON_KEY,{auth:{storage:authStorage,persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});
 authTab("in");
 sb.auth.onAuthStateChange((ev)=>{if(["SIGNED_IN","SIGNED_OUT","INITIAL_SESSION","USER_UPDATED"].includes(ev))setTimeout(enter,0)});
}

/* ================= auto-update =================
   GitHub Pages lets browsers keep old files for up to 10 minutes.
   When a newer app.js is online, refresh the cached files and reload once
   (never while a popup is open, so nothing being typed is lost). */
const BUILD="2026-12-13.8";
async function checkUpdate(){
 if(document.querySelector("dialog[open]"))return;
 try{
  const s=await (await fetch("app.js?check="+Date.now(),{cache:"no-store"})).text(),m=s.match(/const BUILD="([^"]+)"/);
  if(!m||m[1]===BUILD)return;
  const k="crm-upd-"+m[1];if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,"1");
  await Promise.all(["./","index.html","app.js","config.js"].map(u=>fetch(u,{cache:"reload"}).catch(()=>{})));
  if(!document.querySelector("dialog[open]"))location.reload();
 }catch(e){}
}
setTimeout(checkUpdate,3000);setInterval(checkUpdate,2*60*1000);addEventListener("focus",checkUpdate);
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")checkUpdate()});
}
