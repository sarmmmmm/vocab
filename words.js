// คลังศัพท์ TOEIC 8 แคมป์ แคมป์ละ 15 คำ : word|ชนิดคำ|IPA (US)|ความหมาย|ตัวอย่าง|คำแปลตัวอย่าง
const CAMPS=[
{name:"สำนักงาน",words:`schedule|n., v.|ˈskedʒuːl|ตารางเวลา, กำหนดเวลา|The training is scheduled for Monday.|การอบรมถูกกำหนดไว้วันจันทร์
colleague|n.|ˈkɑːliːɡ|เพื่อนร่วมงาน|My colleague will answer your questions.|เพื่อนร่วมงานของฉันจะตอบคำถามของคุณ
document|n.|ˈdɑːkjəmənt|เอกสาร|Please sign the last page of the document.|กรุณาเซ็นชื่อหน้าสุดท้ายของเอกสาร
submit|v.|səbˈmɪt|ส่ง, ยื่น (เอกสาร)|Submit your report by Friday.|ส่งรายงานของคุณภายในวันศุกร์
deadline|n.|ˈdedlaɪn|กำหนดส่ง, เส้นตาย|We met the deadline with one day to spare.|เราทำเสร็จก่อนกำหนดส่งหนึ่งวัน
available|adj.|əˈveɪləbl|ว่าง, พร้อมใช้งาน|Is the meeting room available at two?|ห้องประชุมว่างตอนบ่ายสองไหม
department|n.|dɪˈpɑːrtmənt|แผนก|She works in the sales department.|เธอทำงานในแผนกขาย
assist|v.|əˈsɪst|ช่วยเหลือ|A technician will assist you shortly.|ช่างเทคนิคจะมาช่วยคุณในไม่ช้า
notify|v.|ˈnoʊtɪfaɪ|แจ้งให้ทราบ|Please notify us of any changes.|กรุณาแจ้งเราหากมีการเปลี่ยนแปลงใด ๆ
attach|v.|əˈtætʃ|แนบ, ติด|I have attached the invoice to this email.|ฉันแนบใบแจ้งหนี้มากับอีเมลนี้แล้ว
supervisor|n.|ˈsuːpərvaɪzər|หัวหน้างาน|Ask your supervisor for approval.|ขออนุมัติจากหัวหน้างานของคุณ
require|v.|rɪˈkwaɪər|ต้องการ, กำหนดให้ต้องมี|This form requires a signature.|แบบฟอร์มนี้ต้องมีลายเซ็น
confirm|v.|kənˈfɜːrm|ยืนยัน|I am calling to confirm your appointment.|ฉันโทรมาเพื่อยืนยันนัดหมายของคุณ
urgent|adj.|ˈɜːrdʒənt|เร่งด่วน|We received an urgent request this morning.|เราได้รับคำขอเร่งด่วนเมื่อเช้านี้
postpone|v.|poʊstˈpoʊn|เลื่อนออกไป|The meeting was postponed until Thursday.|การประชุมถูกเลื่อนไปเป็นวันพฤหัสบดี`},
{name:"สมัครงาน",words:`applicant|n.|ˈæplɪkənt|ผู้สมัคร|Each applicant must complete a short test.|ผู้สมัครทุกคนต้องทำแบบทดสอบสั้น ๆ
candidate|n.|ˈkændɪdət|ผู้มีสิทธิ์ได้รับคัดเลือก|We interviewed three candidates today.|วันนี้เราสัมภาษณ์ผู้เข้ารับการคัดเลือกสามคน
resume|n.|ˈrezəmeɪ|ประวัติย่อสำหรับสมัครงาน|Send your resume to the hiring manager.|ส่งประวัติย่อของคุณไปที่ผู้จัดการฝ่ายสรรหา
qualification|n.|ˌkwɑːlɪfɪˈkeɪʃn|คุณสมบัติ, คุณวุฒิ|What qualifications does the job require?|งานนี้ต้องการคุณสมบัติอะไรบ้าง
experience|n.|ɪkˈspɪriəns|ประสบการณ์|She has five years of experience in design.|เธอมีประสบการณ์ด้านออกแบบห้าปี
hire|v.|ˈhaɪər|จ้าง|The company plans to hire ten engineers.|บริษัทวางแผนจะจ้างวิศวกรสิบคน
salary|n.|ˈsæləri|เงินเดือน|The salary depends on experience.|เงินเดือนขึ้นอยู่กับประสบการณ์
benefit|n.|ˈbenɪfɪt|สวัสดิการ, ประโยชน์|Health insurance is one of our benefits.|ประกันสุขภาพเป็นหนึ่งในสวัสดิการของเรา
position|n.|pəˈzɪʃn|ตำแหน่งงาน|The position is still open.|ตำแหน่งนี้ยังเปิดรับอยู่
promote|v.|prəˈmoʊt|เลื่อนตำแหน่ง, ส่งเสริม|He was promoted to plant manager.|เขาได้เลื่อนตำแหน่งเป็นผู้จัดการโรงงาน
employee|n.|ɪmˈplɔɪiː|พนักงาน, ลูกจ้าง|Every employee receives a badge.|พนักงานทุกคนได้รับบัตรประจำตัว
resign|v.|rɪˈzaɪn|ลาออก|She resigned to start her own business.|เธอลาออกไปเริ่มธุรกิจของตัวเอง
recruit|v.|rɪˈkruːt|สรรหา, รับเข้าทำงาน|We recruit new graduates every spring.|เรารับบัณฑิตใหม่เข้าทำงานทุกฤดูใบไม้ผลิ
reference|n.|ˈrefrəns|บุคคลอ้างอิง, การอ้างอิง|Please list two references.|กรุณาระบุบุคคลอ้างอิงสองคน
retire|v.|rɪˈtaɪər|เกษียณ|Mr. Lee will retire at the end of the year.|คุณลีจะเกษียณตอนสิ้นปี`},
{name:"ประชุม",words:`agenda|n.|əˈdʒendə|วาระการประชุม|The budget is first on the agenda.|งบประมาณเป็นวาระแรกของการประชุม
attend|v.|əˈtend|เข้าร่วม|All managers must attend the meeting.|ผู้จัดการทุกคนต้องเข้าร่วมประชุม
propose|v.|prəˈpoʊz|เสนอ|She proposed a new delivery system.|เธอเสนอระบบจัดส่งแบบใหม่
approve|v.|əˈpruːv|อนุมัติ|The director approved the plan.|ผู้อำนวยการอนุมัติแผนแล้ว
participate|v.|pɑːrˈtɪsɪpeɪt|มีส่วนร่วม|Over fifty people participated in the workshop.|มีผู้เข้าร่วมเวิร์กช็อปมากกว่าห้าสิบคน
conference|n.|ˈkɑːnfərəns|การประชุมใหญ่, การสัมมนา|The conference will be held in Bangkok.|การประชุมใหญ่จะจัดขึ้นที่กรุงเทพฯ
presentation|n.|ˌpriːzenˈteɪʃn|การนำเสนอ|His presentation lasted twenty minutes.|การนำเสนอของเขาใช้เวลายี่สิบนาที
suggest|v.|səɡˈdʒest|แนะนำ, เสนอแนะ|I suggest starting with the main problem.|ฉันแนะนำให้เริ่มจากปัญหาหลัก
decision|n.|dɪˈsɪʒn|การตัดสินใจ|We will make a decision tomorrow.|เราจะตัดสินใจกันพรุ่งนี้
summary|n.|ˈsʌməri|บทสรุป|Please send me a summary of the discussion.|กรุณาส่งสรุปการหารือให้ฉัน
negotiate|v.|nɪˈɡoʊʃieɪt|เจรจาต่อรอง|We negotiated a lower price.|เราเจรจาต่อรองราคาให้ต่ำลงได้
agreement|n.|əˈɡriːmənt|ข้อตกลง|Both sides signed the agreement.|ทั้งสองฝ่ายเซ็นข้อตกลงแล้ว
clarify|v.|ˈklærəfaɪ|อธิบายให้ชัดเจน|Could you clarify the second point?|ช่วยอธิบายประเด็นที่สองให้ชัดเจนได้ไหม
objective|n.|əbˈdʒektɪv|วัตถุประสงค์|Our objective is to reduce waste.|วัตถุประสงค์ของเราคือลดของเสีย
unanimous|adj.|juˈnænɪməs|เป็นเอกฉันท์|The vote was unanimous.|ผลโหวตเป็นเอกฉันท์`},
{name:"จัดซื้อ",words:`purchase|v., n.|ˈpɜːrtʃəs|ซื้อ, การซื้อ|We purchased new office chairs.|เราซื้อเก้าอี้สำนักงานใหม่
supplier|n.|səˈplaɪər|ผู้จัดจำหน่าย, ซัพพลายเออร์|Our supplier is based in Vietnam.|ซัพพลายเออร์ของเราอยู่ที่เวียดนาม
order|n., v.|ˈɔːrdər|คำสั่งซื้อ, สั่งซื้อ|Your order will arrive on Tuesday.|คำสั่งซื้อของคุณจะมาถึงวันอังคาร
quote|n.|kwoʊt|ใบเสนอราคา|Can you send us a quote for fifty units?|ช่วยส่งใบเสนอราคาสำหรับห้าสิบชิ้นให้เราได้ไหม
delivery|n.|dɪˈlɪvəri|การจัดส่ง|Delivery is free for large orders.|จัดส่งฟรีสำหรับคำสั่งซื้อจำนวนมาก
shipment|n.|ˈʃɪpmənt|สินค้าที่ขนส่ง, การขนส่ง|The shipment was delayed by bad weather.|สินค้าที่ขนส่งล่าช้าเพราะอากาศไม่ดี
inventory|n.|ˈɪnvəntɔːri|สินค้าคงคลัง|We check the inventory every month.|เราตรวจสินค้าคงคลังทุกเดือน
warranty|n.|ˈwɔːrənti|การรับประกันสินค้า|The motor comes with a two-year warranty.|มอเตอร์ตัวนี้มีการรับประกันสองปี
defective|adj.|dɪˈfektɪv|ชำรุด, มีตำหนิ|We will replace any defective items.|เราจะเปลี่ยนสินค้าที่ชำรุดให้
refund|n., v.|ˈriːfʌnd|เงินคืน, คืนเงิน|You can request a refund within 30 days.|คุณขอเงินคืนได้ภายใน 30 วัน
quantity|n.|ˈkwɑːntəti|ปริมาณ, จำนวน|Please check the quantity before signing.|กรุณาตรวจจำนวนก่อนเซ็นชื่อ
contract|n.|ˈkɑːntrækt|สัญญา|The contract ends in December.|สัญญาสิ้นสุดในเดือนธันวาคม
estimate|v., n.|ˈestɪmeɪt|ประเมิน, การประมาณการ|They estimated the cost at $4,000.|พวกเขาประเมินค่าใช้จ่ายไว้ที่ 4,000 ดอลลาร์
warehouse|n.|ˈwerhaʊs|โกดังสินค้า|The boxes are stored in the warehouse.|กล่องถูกเก็บไว้ในโกดัง
out of stock|adj. phr.|ˌaʊt əv ˈstɑːk|สินค้าหมด|That model is currently out of stock.|รุ่นนั้นสินค้าหมดอยู่ในขณะนี้`},
{name:"เดินทาง",words:`itinerary|n.|aɪˈtɪnəreri|กำหนดการเดินทาง|Your itinerary includes two factory visits.|กำหนดการเดินทางของคุณมีการเยี่ยมโรงงานสองแห่ง
departure|n.|dɪˈpɑːrtʃər|การออกเดินทาง|Arrive two hours before departure.|มาถึงก่อนออกเดินทางสองชั่วโมง
reservation|n.|ˌrezərˈveɪʃn|การจอง|I have a reservation under the name Somchai.|ผมจองไว้ในชื่อสมชาย
accommodation|n.|əˌkɑːməˈdeɪʃn|ที่พัก|The price includes accommodation and meals.|ราคานี้รวมที่พักและอาหาร
baggage|n.|ˈbæɡɪdʒ|กระเป๋าเดินทาง, สัมภาระ|Please do not leave your baggage unattended.|กรุณาอย่าทิ้งสัมภาระไว้โดยไม่มีคนดูแล
delay|n., v.|dɪˈleɪ|ความล่าช้า, ทำให้ล่าช้า|We apologize for the delay.|เราขออภัยในความล่าช้า
cancel|v.|ˈkænsl|ยกเลิก|The flight was canceled due to fog.|เที่ยวบินถูกยกเลิกเพราะหมอก
destination|n.|ˌdestɪˈneɪʃn|จุดหมายปลายทาง|We reached our destination on time.|เราถึงจุดหมายปลายทางตรงเวลา
passenger|n.|ˈpæsɪndʒər|ผู้โดยสาร|Passengers should board at gate 12.|ผู้โดยสารควรขึ้นเครื่องที่ประตู 12
fare|n.|fer|ค่าโดยสาร|The train fare has gone up.|ค่าโดยสารรถไฟขึ้นราคาแล้ว
transfer|v., n.|ˈtrænsfɜːr|เปลี่ยนสาย, โอนย้าย|Transfer to the Green Line at Siam.|เปลี่ยนไปสายสีเขียวที่สยาม
complimentary|adj.|ˌkɑːmplɪˈmentri|ให้ฟรี, เป็นอภินันทนาการ|Breakfast is complimentary for all guests.|อาหารเช้าฟรีสำหรับแขกทุกคน
vacancy|n.|ˈveɪkənsi|ห้องว่าง, ตำแหน่งว่าง|The hotel has no vacancies this weekend.|โรงแรมไม่มีห้องว่างสุดสัปดาห์นี้
aisle|n.|aɪl|ทางเดินระหว่างที่นั่งหรือชั้นวาง|I would prefer an aisle seat.|ฉันอยากได้ที่นั่งติดทางเดิน
reimburse|v.|ˌriːɪmˈbɜːrs|เบิกจ่ายคืน|The company will reimburse your taxi costs.|บริษัทจะจ่ายค่าแท็กซี่คืนให้คุณ`},
{name:"การเงิน",words:`budget|n.|ˈbʌdʒɪt|งบประมาณ|The project is under budget.|โครงการใช้เงินต่ำกว่างบประมาณ
invoice|n.|ˈɪnvɔɪs|ใบแจ้งหนี้|Payment is due 30 days after the invoice date.|ครบกำหนดชำระ 30 วันหลังวันที่ในใบแจ้งหนี้
expense|n.|ɪkˈspens|ค่าใช้จ่าย|Keep receipts for all travel expenses.|เก็บใบเสร็จค่าใช้จ่ายการเดินทางทั้งหมด
revenue|n.|ˈrevənuː|รายได้ (ขององค์กร)|Revenue rose by eight percent.|รายได้เพิ่มขึ้นแปดเปอร์เซ็นต์
profit|n.|ˈprɑːfɪt|กำไร|The shop made a small profit last year.|ร้านทำกำไรได้เล็กน้อยเมื่อปีที่แล้ว
invest|v.|ɪnˈvest|ลงทุน|They invested in new equipment.|พวกเขาลงทุนซื้ออุปกรณ์ใหม่
account|n.|əˈkaʊnt|บัญชี|Please check your account balance.|กรุณาตรวจยอดเงินในบัญชีของคุณ
deposit|n., v.|dɪˈpɑːzɪt|เงินมัดจำ, ฝากเงิน|A ten percent deposit is required.|ต้องจ่ายเงินมัดจำสิบเปอร์เซ็นต์
loan|n.|loʊn|เงินกู้|The bank approved our loan.|ธนาคารอนุมัติเงินกู้ของเราแล้ว
interest|n.|ˈɪntrəst|ดอกเบี้ย, ความสนใจ|The loan has a low interest rate.|เงินกู้นี้มีอัตราดอกเบี้ยต่ำ
due|adj.|duː|ครบกำหนด, ถึงกำหนด|The rent is due on the first of the month.|ค่าเช่าครบกำหนดจ่ายวันที่หนึ่งของเดือน
audit|n., v.|ˈɔːdɪt|การตรวจสอบบัญชี, ตรวจสอบ|The annual audit begins next week.|การตรวจสอบบัญชีประจำปีเริ่มสัปดาห์หน้า
receipt|n.|rɪˈsiːt|ใบเสร็จรับเงิน|Would you like a printed receipt?|คุณต้องการใบเสร็จแบบพิมพ์ไหม
transaction|n.|trænˈzækʃn|ธุรกรรม|Each transaction is recorded automatically.|ทุกธุรกรรมถูกบันทึกโดยอัตโนมัติ
quarterly|adj., adv.|ˈkwɔːrtərli|รายไตรมาส|We publish quarterly financial results.|เราเผยแพร่ผลประกอบการรายไตรมาส`},
{name:"การตลาด",words:`advertise|v.|ˈædvərtaɪz|โฆษณา|We advertise mainly on social media.|เราโฆษณาบนโซเชียลมีเดียเป็นหลัก
customer|n.|ˈkʌstəmər|ลูกค้า|Customers appreciate quick replies.|ลูกค้าชอบการตอบกลับที่รวดเร็ว
launch|v., n.|lɔːntʃ|เปิดตัว, การเปิดตัว|The new app will launch in March.|แอปใหม่จะเปิดตัวในเดือนมีนาคม
campaign|n.|kæmˈpeɪn|แคมเปญ, การรณรงค์|The campaign doubled our sales.|แคมเปญนี้ทำให้ยอดขายของเราเพิ่มเป็นสองเท่า
survey|n.|ˈsɜːrveɪ|แบบสำรวจ|Please take a moment to complete our survey.|กรุณาสละเวลาทำแบบสำรวจของเรา
competitor|n.|kəmˈpetɪtər|คู่แข่ง|Our competitor lowered its prices.|คู่แข่งของเราลดราคาลง
demand|n.|dɪˈmænd|ความต้องการ (ของตลาด)|Demand for solar panels is growing.|ความต้องการแผงโซลาร์เซลล์กำลังเพิ่มขึ้น
feature|n.|ˈfiːtʃər|คุณสมบัติเด่น|The best feature is the long battery life.|คุณสมบัติที่ดีที่สุดคือแบตเตอรี่ใช้ได้นาน
discount|n.|ˈdɪskaʊnt|ส่วนลด|Members receive a 15 percent discount.|สมาชิกได้รับส่วนลด 15 เปอร์เซ็นต์
brochure|n.|broʊˈʃʊr|โบรชัวร์, แผ่นพับ|Take a brochure from the front desk.|หยิบโบรชัวร์ได้ที่แผนกต้อนรับ
target|n., v.|ˈtɑːrɡɪt|เป้าหมาย, มุ่งเป้าไปที่|The product targets young families.|สินค้านี้มุ่งเป้าไปที่ครอบครัวรุ่นใหม่
feedback|n.|ˈfiːdbæk|ความคิดเห็นตอบกลับ|We welcome your feedback.|เรายินดีรับฟังความคิดเห็นของคุณ
exhibition|n.|ˌeksɪˈbɪʃn|นิทรรศการ, งานแสดงสินค้า|Our booth at the exhibition was crowded.|บูธของเราในงานแสดงสินค้ามีคนแน่น
reputation|n.|ˌrepjuˈteɪʃn|ชื่อเสียง|The brand has an excellent reputation.|แบรนด์นี้มีชื่อเสียงดีเยี่ยม
expand|v.|ɪkˈspænd|ขยาย|We plan to expand into new markets.|เราวางแผนขยายไปสู่ตลาดใหม่`},
{name:"โรงงาน",words:`maintenance|n.|ˈmeɪntənəns|การบำรุงรักษา|The elevator is closed for maintenance.|ลิฟต์ปิดเพื่อบำรุงรักษา
equipment|n.|ɪˈkwɪpmənt|อุปกรณ์, เครื่องมือ|Wear safety equipment at all times.|สวมอุปกรณ์นิรภัยตลอดเวลา
inspect|v.|ɪnˈspekt|ตรวจสอบ, ตรวจสภาพ|Engineers inspect the panels every week.|วิศวกรตรวจสอบตู้ไฟฟ้าทุกสัปดาห์
repair|v., n.|rɪˈper|ซ่อม, การซ่อม|It took three hours to repair the pump.|ใช้เวลาสามชั่วโมงในการซ่อมปั๊ม
install|v.|ɪnˈstɔːl|ติดตั้ง|They installed a new control system.|พวกเขาติดตั้งระบบควบคุมใหม่
malfunction|n., v.|ˌmælˈfʌŋkʃn|การทำงานผิดปกติ|A sensor malfunction stopped the line.|เซนเซอร์ทำงานผิดปกติทำให้สายการผลิตหยุด
replace|v.|rɪˈpleɪs|เปลี่ยนแทน|Replace the filter every six months.|เปลี่ยนไส้กรองทุกหกเดือน
assembly|n.|əˈsembli|การประกอบ|The assembly line runs 24 hours a day.|สายการประกอบทำงาน 24 ชั่วโมง
manufacture|v.|ˌmænjuˈfæktʃər|ผลิต (ในโรงงาน)|The parts are manufactured in Rayong.|ชิ้นส่วนเหล่านี้ผลิตที่ระยอง
efficient|adj.|ɪˈfɪʃnt|มีประสิทธิภาพ|The new motor is more efficient.|มอเตอร์ตัวใหม่มีประสิทธิภาพมากกว่า
capacity|n.|kəˈpæsəti|กำลังการผลิต, ความจุ|The plant is running at full capacity.|โรงงานกำลังเดินเครื่องเต็มกำลังการผลิต
hazardous|adj.|ˈhæzərdəs|เป็นอันตราย|Store hazardous materials separately.|เก็บวัสดุอันตรายแยกต่างหาก
comply|v.|kəmˈplaɪ|ปฏิบัติตาม (กฎ)|All sites must comply with safety rules.|ทุกไซต์งานต้องปฏิบัติตามกฎความปลอดภัย
shut down|phr. v.|ˌʃʌt ˈdaʊn|ปิดเครื่อง, หยุดเดินเครื่อง|Shut down the machine before cleaning it.|ปิดเครื่องก่อนทำความสะอาด
procedure|n.|prəˈsiːdʒər|ขั้นตอนการปฏิบัติงาน|Follow the procedure step by step.|ทำตามขั้นตอนการปฏิบัติงานทีละขั้น`}
];
