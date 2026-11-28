// Smart Travel Medicine & Prophylaxis Navigator — Clinical Data & Decision Engine
// Follows Bedside UI rules: bilingual EN/TH (drug names stay in English; disease names keep English + Thai support).
(function () {
  const CHANGELOG = [
    {
      version: 'v1.0.1',
      date: '28 Nov 2026',
      features: [
        'Self-treatment tabs now follow the patient profile: age, pregnancy and severe renal impairment change the traveler\'s diarrhea and altitude advice.',
        'Children: malaria doses by weight (CDC), azithromycin 10 mg/kg for diarrhea, and acetazolamide mg/kg dosing for altitude.',
        'Vaccine cards show "Not for This Age" below the vaccine\'s minimum age.',
        'References updated: IDAT adult immunization 2026 and CDC Yellow Book chapters; two untraceable Thai citations removed.',
        'Countries checked against the CDC country table, CDC dog-rabies list and CDC Japanese encephalitis table; malaria areas now named for every malaria country.',
        'Altitude: dexamethasone dose for children, acetazolamide duration and weight over 100 kg, and fuller HAPE advice.',
        'Donate button with a PromptPay QR code to support the guide.',
        'The Key to symbols button now sits beside the Map / Table switch.'
      ],
      bugs: [
        'Rabies: "boosters only, no RIG" now applies only after a completed series; added warnings for late departure and immunocompromise, and the CDC 3-year limit.',
        'Diarrhea tab offered ciprofloxacin to a traveler marked pregnant in the profile.',
        'Malaria advice now counts outdoor and remote activities as rural exposure.',
        'Typhoid level restored for Saudi Arabia, Russia and Brunei.',
        'Altitude: prior AMS with rapid ascent above 2800 m is now high risk; low and moderate risk colours corrected.',
        'Japanese encephalitis: stays over 2 weeks are now "Consider" (IDAT); the day 0 and 7 schedule is limited to ages 18–65.',
        'Blank itinerary fields are now announced; Thai table text translated; map countries reachable by keyboard.',
        'Yellow fever status corrected for Burkina Faso, Benin, South Sudan, Nigeria and Liberia, and certificate rules for 22 other countries.',
        'Malaria areas corrected (including Myanmar, Dominican Republic, Ethiopia and Zimbabwe); Bhutan is now mosquito avoidance only.',
        'Brunei added to dog-rabies risk; Russia and Singapore added to Japanese encephalitis.',
        'Rabies advice now follows the 2021 Thai DDC guideline: RIG for every exposure in immunocompromised travelers, and booster doses by time since the last dose.',
        'Clicking a country on the map no longer draws a rectangular box around it.',
        'Vaccine cards with several points, such as rabies, now show them as a bullet list.'
      ]
    },
    {
      version: 'v1.0.0',
      date: '26 Nov 2026',
      features: [
        'Full global coverage (205 countries and territories: 174 clickable Natural Earth country border polygons including French Guiana split from France + 31 island/microstate markers including Hawaii) with instant EN/TH search, zoom/pan controls, and comparison table.',
        'Clicking any country highlights its exact border polygon, its geographic region, and its relevant climate belt (Tropical 23.5°N–23.5°S, Subtropical 23.5°–35°, Temperate 35°–60°, or Subarctic >60°) with travel-medicine context.',
        'Itinerary-driven vaccine engine covering Yellow Fever (IHR 10-day rules), Meningococcal ACWY (Hajj/Umrah requirement & African meningitis belt), Japanese Encephalitis, Rabies PrEP, Typhoid (including Pakistan XDR note), and Hepatitis A/B with pregnancy, immunocompromise, infant, and age ≥60 precautions.',
        'Malaria chemoprophylaxis selector ranking Atovaquone-proguanil (Malarone), Doxycycline, Mefloquine, and Chloroquine by regional resistance (CQS/CQR/MEFR), trip duration, lead time, and contraindications.',
        'Self-treatment toolkits for Traveler\'s Diarrhea (IDSA/ISTM) and Acute Altitude Illness / AMS, HACE, HAPE (WMS 2024) in English and Thai.'
      ],
      bugs: []
    }
  ];

  const CHANGELOG_TH = {
    'v1.0.1': {
      date: '28 พ.ย. 2569',
      features: [
        'แท็บดูแลตนเองใช้ข้อมูลผู้เดินทางแล้ว: อายุ การตั้งครรภ์ และไตเสื่อมรุนแรง เปลี่ยนคำแนะนำเรื่องอุจจาระร่วงและความสูง',
        'เด็ก: ขนาดยาป้องกันมาลาเรียตามน้ำหนัก (CDC), Azithromycin 10 mg/kg สำหรับอุจจาระร่วง และ Acetazolamide ตาม mg/kg สำหรับความสูง',
        'การ์ดวัคซีนแสดง "ยังไม่ถึงเกณฑ์อายุ" เมื่ออายุต่ำกว่าเกณฑ์ของวัคซีน',
        'ปรับเอกสารอ้างอิง: คำแนะนำวัคซีนผู้ใหญ่ IDAT 2569 และบทใน CDC Yellow Book นำเอกสารไทย 2 รายการที่สืบค้นไม่พบออก',
        'ตรวจสอบรายประเทศกับตาราง CDC รายชื่อประเทศเสี่ยงพิษสุนัขบ้า และตาราง JE ของ CDC ระบุพื้นที่มาลาเรียครบทุกประเทศที่มีการแพร่เชื้อ',
        'ความสูง: เพิ่มขนาด Dexamethasone ในเด็ก ระยะเวลาและขนาด Acetazolamide เมื่อน้ำหนักเกิน 100 กก. และคำแนะนำ HAPE ที่ครบขึ้น',
        'ปุ่มสนับสนุนพร้อม QR พร้อมเพย์สำหรับสนับสนุนคู่มือ',
        'ย้ายปุ่มคำอธิบายสัญลักษณ์ไปไว้ข้างปุ่มสลับแผนที่/ตาราง'
      ],
      bugs: [
        'Rabies: "ฉีดกระตุ้นอย่างเดียว ไม่ต้องให้ RIG" ใช้เฉพาะผู้ที่ฉีดครบชุดแล้ว เพิ่มคำเตือนกรณีเดินทางกระชั้นและภูมิคุ้มกันบกพร่อง และเกณฑ์ 3 ปีของ CDC',
        'แท็บอุจจาระร่วงเคยแนะนำ Ciprofloxacin ให้ผู้เดินทางที่ระบุว่าตั้งครรภ์',
        'คำแนะนำมาลาเรียนับกิจกรรมกลางแจ้งและพื้นที่ห่างไกลเป็นความเสี่ยงแบบชนบท',
        'คืนระดับความเสี่ยง Typhoid ของซาอุดีอาระเบีย รัสเซีย และบรูไน',
        'ความสูง: ผู้เคยเป็น AMS และขึ้นเร็วเกิน 2800 ม. จัดเป็นความเสี่ยงสูง และแก้สีระดับต่ำ/ปานกลาง',
        'JE: พำนักเกิน 2 สัปดาห์เป็น "พิจารณา" (IDAT) ตารางวันที่ 0 และ 7 ใช้เฉพาะอายุ 18–65 ปี',
        'แจ้งเมื่อเว้นช่องแผนเดินทางว่าง แปลข้อความในตารางเป็นภาษาไทย และเลือกประเทศบนแผนที่ด้วยแป้นพิมพ์ได้',
        'แก้สถานะไข้เหลืองของบูร์กินาฟาโซ เบนิน ซูดานใต้ ไนจีเรีย และไลบีเรีย และข้อกำหนดใบรับรองของอีก 22 ประเทศ',
        'แก้พื้นที่มาลาเรีย (รวมเมียนมา โดมินิกัน เอธิโอเปีย และซิมบับเว) ภูฏานเปลี่ยนเป็นป้องกันยุงกัดอย่างเดียว',
        'เพิ่มบรูไนเป็นประเทศเสี่ยงพิษสุนัขบ้า และเพิ่มรัสเซียกับสิงคโปร์ใน Japanese encephalitis',
        'คำแนะนำพิษสุนัขบ้าปรับตามแนวทางกรมควบคุมโรค 2564: ผู้ภูมิคุ้มกันบกพร่องให้ RIG ทุกครั้งที่สัมผัสโรค และกำหนดเข็มกระตุ้นตามระยะเวลาจากเข็มสุดท้าย',
        'คลิกเลือกประเทศบนแผนที่แล้วไม่มีกรอบสี่เหลี่ยมครอบอีกต่อไป',
        'การ์ดวัคซีนที่มีหลายประเด็น เช่น พิษสุนัขบ้า แสดงเป็นรายการหัวข้อย่อย'
      ]
    },
    'v1.0.0': {
      date: '26 พ.ย. 2569',
      features: [
        'ครอบคลุมทั่วโลก 205 ประเทศและดินแดน (ขอบเขตประเทศจริง Natural Earth 174 แห่งโดยแยกเฟรนช์เกียนาออกจากฝรั่งเศส + หมุดเกาะ/รัฐขนาดเล็ก 31 แห่งรวมถึงฮาวาย) พร้อมค้นหา EN/ไทย ซูม/เลื่อนแผนที่ และตารางเปรียบเทียบ',
        'เมื่อคลิกประเทศใดก็ตามจะไฮไลต์ขอบเขตประเทศนั้น พร้อมไฮไลต์ภูมิภาคและแถบภูมิอากาศที่เกี่ยวข้อง (เขตร้อน 23.5°N–23.5°S, เขตกึ่งร้อน 23.5°–35°, เขตอบอุ่น 35°–60°, เขตกึ่งขั้วโลก >60°) เพื่อสื่อบริบทโรคประจำถิ่น',
        'อัลกอริทึมแนะนำวัคซีนตามแผนเดินทางครอบคลุม Yellow Fever (กฎ IHR 10 วัน), Meningococcal ACWY (ข้อบังคับฮัจญ์/อุมเราะห์ และแถบเยื่อหุ้มสมองอักเสบในแอฟริกา), Japanese Encephalitis, Rabies PrEP, Typhoid (รวมเชื้อดื้อยา XDR ในปากีสถาน) และ Hepatitis A/B พร้อมคำเตือนในหญิงตั้งครรภ์ ภูมิคุ้มกันบกพร่อง ทารก และอายุ ≥60 ปี',
        'ตัวเลือกยาป้องกันมาลาเรียจัดลำดับ Atovaquone-proguanil (Malarone), Doxycycline, Mefloquine และ Chloroquine ตามเชื้อดื้อยารายพื้นที่ (CQS/CQR/MEFR) ระยะเวลาทริป เวลาเตรียมตัว และข้อห้ามใช้',
        'ชุดแนวทางดูแลตนเองสำหรับ Traveler\'s Diarrhea (IDSA/ISTM) และ Acute Altitude Illness / AMS, HACE, HAPE (WMS 2024) รองรับสองภาษา (EN/TH)'
      ],
      bugs: []
    }
  };

  const mal = (res, urbanFree, en, th) => ({ res, urbanFree, where: { en, th } });
  const bi = (en, th) => ({ en, th });

  const CURATED = {
    // --- Southeast Asia (11 — complete ASEAN + Timor-Leste) ---
    'Thailand': {
      th: 'ประเทศไทย', reg: 'sea', ll: [100.5, 15.8], yfFromRisk: 1, typhoid: 'mod', je: 1, rabies: 1,
      malaria: mal('mefr', 1,
        "Provinces bordering Myanmar, Cambodia (except Buri Ram) and Malaysia (prophylaxis advised there). Rare elsewhere, including Bangkok, Chiang Mai, Chiang Rai, Koh Samui and Phuket; none in Pattaya or the Krabi islands. Elsewhere: mosquito avoidance only.",
        "จังหวัดชายแดนเมียนมา กัมพูชา (ยกเว้นบุรีรัมย์) และมาเลเซีย (แนะนำกินยาป้องกัน) พบน้อยในพื้นที่อื่น รวมกรุงเทพฯ เชียงใหม่ เชียงราย เกาะสมุย ภูเก็ต ไม่มีในพัทยาและหมู่เกาะกระบี่ พื้นที่อื่น: ป้องกันยุงกัดอย่างเดียว")
    },
    'Vietnam': {
      th: 'เวียดนาม', reg: 'sea', ll: [106.2, 20.5], typhoid: 'mod', je: 1, rabies: 1,
      malaria: mal('mefr', 1,
        "Rural areas. Mefloquine resistance in Binh Duong, Binh Phuoc, Dak Lak, Dak Nong, Gia Lai, Khanh Hoa, Kon Tum, Lam Dong, Ninh Thuan and Tay Ninh. Mekong and Red River deltas: mosquito avoidance only. None in Hanoi, Hai Phong, Da Nang, Nha Trang, Quy Nhon or Ho Chi Minh City.",
        "พื้นที่ชนบท พบเชื้อดื้อ Mefloquine ใน Binh Duong, Binh Phuoc, Dak Lak, Dak Nong, Gia Lai, Khanh Hoa, Kon Tum, Lam Dong, Ninh Thuan และ Tay Ninh ดินดอนแม่น้ำโขงและแม่น้ำแดง: ป้องกันยุงกัดอย่างเดียว ไม่มีความเสี่ยงในฮานอย ไฮฟอง ดานัง ญาจาง กวีเญิน และโฮจิมินห์")
    },
    'Cambodia': {
      th: 'กัมพูชา', reg: 'sea', ll: [105.0, 12.2], yfFromRisk: 1, typhoid: 'mod', je: 1, rabies: 1,
      malaria: mal('mefr', 1,
        "Pockets in rural and forested areas (prophylaxis advised there). Areas with rare cases: mosquito avoidance only. None or negligible in Phnom Penh, Siem Reap and Angkor Wat.",
        "พื้นที่ชนบทและป่าบางจุด (แนะนำกินยาป้องกัน) พื้นที่พบน้อย: ป้องกันยุงกัดอย่างเดียว ไม่มีหรือน้อยมากในพนมเปญ เสียมราฐ และนครวัด")
    },
    'Laos': {
      th: 'ลาว', reg: 'sea', ll: [102.6, 18.2], typhoid: 'mod', je: 1, rabies: 1,
      malaria: mal('mefr', 1,
        "Attapeu, Champasak, Khammouane, Salavan, Savannakhet and Sekong (prophylaxis advised there). Northern Laos: mosquito avoidance only. None in Vientiane or Luang Prabang.",
        "อัตตะปือ จำปาสัก คำม่วน สาละวัน สะหวันนะเขต และเซกอง (แนะนำกินยาป้องกัน) ลาวตอนเหนือ: ป้องกันยุงกัดอย่างเดียว ไม่มีความเสี่ยงในเวียงจันทน์และหลวงพระบาง")
    },
    'Myanmar (Burma)': {
      th: 'เมียนมา', reg: 'sea', ll: [96.2, 21.0], yfFromRisk: 1, typhoid: 'mod', je: 1, rabies: 1,
      malaria: mal('mefr', 0,
        "All areas. Mefloquine resistance in Bago, Tanintharyi, Kachin, Kayah, Kayin and Shan.",
        "ทุกพื้นที่ พบเชื้อดื้อ Mefloquine ใน Bago, Tanintharyi, คะฉิ่น คะยา กะเหรี่ยง และฉาน")
    },
    'Malaysia': {
      th: 'มาเลเซีย', reg: 'sea', ll: [102.0, 4.2], yfFromRisk: 1, typhoid: 'mod', je: 1, rabies: 1,
      malaria: mal('cqr', 1,
        'Deep rural forested areas, chiefly Sabah & Sarawak in Malaysian Borneo (zoonotic P. knowlesi). None in Kuala Lumpur, Penang, or coastal resorts.',
        'พื้นที่ป่าลึกโดยเฉพาะรัฐซาบาห์และซาราวักบนเกาะบอร์เนียว (เชื้อ P. knowlesi) ไม่มีความเสี่ยงในกัวลาลัมเปอร์ ปีนัง หรือรีสอร์ตชายฝั่ง')
    },
    'Singapore': {
      th: 'สิงคโปร์', reg: 'sea', ll: [103.8, 1.35], je: 1, yfFromRisk: 1, hepaLow: 1
    },
    'Indonesia': {
      th: 'อินโดนีเซีย', reg: 'sea', ll: [114.0, -1.0], yfFromRisk: 1, typhoid: 'mod', je: 1, rabies: 1,
      malaria: mal('cqr', 1,
        "All of eastern Indonesia (Maluku, North Maluku, East Nusa Tenggara including Labuan Bajo and Komodo, Papua, West Papua); rural Kalimantan, West Nusa Tenggara (including Lombok), Sulawesi and Sumatra; low in rural Java. None in Jakarta, Ubud, Bali or Java resorts.",
        "ทุกพื้นที่ฝั่งตะวันออก (มาลูกู, มาลูกูเหนือ, นูซาเต็งการาตะวันออกรวม Labuan Bajo และโคโมโด, ปาปัว, ปาปัวตะวันตก) ชนบทของกาลิมันตัน นูซาเต็งการาตะวันตก (รวมลอมบอก) สุลาเวสี และสุมาตรา ความเสี่ยงต่ำในชนบทชวา ไม่มีความเสี่ยงในจาการ์ตา อูบุด และรีสอร์ตในบาหลีหรือชวา")
    },
    'Philippines': {
      th: 'ฟิลิปปินส์', reg: 'sea', ll: [122.0, 12.5], yfFromRisk: 1, typhoid: 'mod', je: 1, rabies: 1,
      malaria: mal('cqr', 1,
        "Palawan and the Mindanao island group. None in Metro Manila or other urban areas.",
        "จังหวัดปาลาวันและหมู่เกาะมินดาเนา ไม่มีความเสี่ยงในมะนิลาและเขตเมืองอื่น")
    },
    'Brunei': {
      th: 'บรูไน', reg: 'sea', ll: [114.7, 4.5], rabies: 1, yfFromRisk: 1, je: 1
    },
    'Timor-Leste': {
      th: 'ติมอร์-เลสเต', reg: 'sea', ll: [125.7, -8.8], typhoid: 'mod', je: 1, rabies: 1
    },

    // --- East Asia (6) ---
    'China': {
      th: 'จีน', reg: 'ea', ll: [104.0, 35.5], yfFromRisk: 1, typhoid: 'mod', je: 1, rabies: 1,
      altitude: bi('Tibet (Lhasa 3650 m), Qinghai, western Sichuan', 'ทิเบต (ลาซา 3650 ม.), ชิงไห่, เสฉวนตะวันตก')
    },
    'Japan': {
      th: 'ญี่ปุ่น', reg: 'ea', ll: [138.5, 36.5], je: 1, hepaLow: 1
    },
    'South Korea': {
      th: 'เกาหลีใต้', reg: 'ea', ll: [127.8, 36.3], je: 1, rabies: 1, hepaLow: 1,
      malaria: mal('cqs', 1,
        'Limited to rural northern areas near the DMZ (northern Gyeonggi, Gangwon, Incheon; Mar–Dec, P. vivax). None in Seoul, Busan, or Jeju.',
        'จำกัดเฉพาะชนบททางเหนือใกล้เขต DMZ (ตอนเหนือของคยองกี คังวอน อินชอน ช่วง มี.ค.–ธ.ค.) ไม่มีความเสี่ยงในโซล ปูซาน หรือเชจู')
    },
    'North Korea': {
      th: 'เกาหลีเหนือ', reg: 'ea', ll: [127.1, 40.3], yfFromRisk: 1, typhoid: 'mod', je: 1, rabies: 1,
      malaria: mal('cqs', 1,
        'Southern provinces (100% P. vivax, chloroquine-sensitive). None in Pyongyang city.',
        'จังหวัดทางตอนใต้ (เชื้อ P. vivax 100% ไวต่อยา Chloroquine) ไม่มีความเสี่ยงในกรุงเปียงยาง')
    },
    'Taiwan': {
      th: 'ไต้หวัน', reg: 'ea', ll: [121.0, 23.7], je: 1, hepaLow: 1
    },
    'Hong Kong': {
      th: 'ฮ่องกง', reg: 'ea', ll: [114.15, 22.3], hepaLow: 1
    },
    'Mongolia': {
      th: 'มองโกเลีย', reg: 'ea', ll: [103.8, 46.8], typhoid: 'mod', rabies: 1
    },

    // --- South Asia (6) ---
    'India': {
      th: 'อินเดีย', reg: 'sa', ll: [78.5, 21.0], yfFromRisk: 1, typhoid: 'high', je: 1, rabies: 1,
      altitude: bi('Ladakh (Leh 3500 m), Sikkim', 'ลาดักห์ (เลห์ 3500 ม.), สิกขิม'),
      malaria: mal('cqr', 0,
        'All areas below 2000 m including Delhi, Mumbai, and Goa; none above 2000 m in Himachal Pradesh, Ladakh, and Sikkim.',
        'ทุกพื้นที่ต่ำกว่า 2000 ม. รวมทั้งเดลี มุมไบ และกัว ยกเว้นพื้นที่สูงเกิน 2000 ม. ในหิมาจัลประเทศ ลาดักห์ และสิกขิม')
    },
    'Nepal': {
      th: 'เนปาล', reg: 'sa', ll: [84.1, 28.4], yfFromRisk: 1, typhoid: 'high', je: 1, rabies: 1,
      altitude: bi('Everest / Annapurna treks (>5000 m)', 'เส้นทางเดินเขา Everest / Annapurna (>5000 ม.)'),
      malaria: mal('cqr', 1,
        "Below 2000 m in Sudurpashchim and Karnali provinces (prophylaxis advised there). None in Kathmandu, Pokhara or typical Himalayan treks. Elsewhere: mosquito avoidance only.",
        "ต่ำกว่า 2000 ม. ในจังหวัด Sudurpashchim และ Karnali (แนะนำกินยาป้องกัน) ไม่มีความเสี่ยงในกาฐมาณฑุ โพครา และเส้นทางเดินเขาหิมาลัยทั่วไป พื้นที่อื่น: ป้องกันยุงกัดอย่างเดียว")
    },
    'Sri Lanka': {
      th: 'ศรีลังกา', reg: 'sa', ll: [80.7, 7.9], yfFromRisk: 1, typhoid: 'high', je: 1, rabies: 1
    },
    'Bangladesh': {
      th: 'บังกลาเทศ', reg: 'sa', ll: [90.4, 23.7], yfFromRisk: 1, typhoid: 'high', je: 1, rabies: 1,
      malaria: mal('cqr', 1,
        "Chittagong Hill Tracts, Chattogram and Cox’s Bazar; Mymensingh, Netrakona, Sherpur, Kurigram, Habiganj, Moulvibazar, Sunamganj and Sylhet districts. None in Dhaka.",
        "Chittagong Hill Tracts, Chattogram และ Cox’s Bazar รวมถึงเขต Mymensingh, Netrakona, Sherpur, Kurigram, Habiganj, Moulvibazar, Sunamganj และ Sylhet ไม่มีความเสี่ยงในกรุงธากา")
    },
    'Pakistan': {
      th: 'ปากีสถาน', reg: 'sa', ll: [69.3, 30.4], yfFromRisk: 1, typhoid: 'xdr', je: 1, rabies: 1,
      altitude: bi('Karakoram / Gilgit-Baltistan (>3500 m)', 'เทือกเขาคาราโครัม / กิลกิต-บัลติสถาน (>3500 ม.)'),
      malaria: mal('cqr', 0,
        'All areas below 2500 m including Karachi, Lahore, and Islamabad.',
        'ทุกพื้นที่ต่ำกว่า 2500 ม. รวมทั้งการาจี ลาฮอร์ และอิสลามาบัด')
    },
    'Maldives': {
      th: 'มัลดีฟส์', reg: 'sa', ll: [73.5, 3.2], yfFromRisk: 1, typhoid: 'mod'
    },
    'Bhutan': {
      th: 'ภูฏาน', reg: 'sa', ll: [90.4, 27.5], typhoid: 'high', je: 1, rabies: 1,
      altitude: bi('Thimphu (2300 m), Paro / Tiger\'s Nest (3100 m), mountain passes (>3500 m)', 'ทิมพู (2300 ม.), พาโร/วัดถ้ำเสือ (3100 ม.), ช่องเขาสูง (>3500 ม.)'),
      malaria: mal('cqr', 1,
        'Rare cases only in rural districts <1700 m along the southern India border; mosquito avoidance sufficient for standard itineraries (none in Thimphu, Paro, Punakha).',
        'พบผู้ป่วยน้อยมากเฉพาะชนบทต่ำกว่า 1700 ม. ชายแดนอินเดียทางใต้ แผนเดินทางมาตรฐานเน้นทายากันยุง (ไม่มีความเสี่ยงในทิมพู พาโร ปูนาคา)')
    },

    // --- Middle East & North Africa (8) ---
    'Saudi Arabia': {
      th: 'ซาอุดีอาระเบีย', reg: 'mena', ll: [45.0, 24.0], yfFromRisk: 1, meningo: 'hajj', rabies: 1,
      malaria: mal('cqr', 1,
        'Southwestern provinces bordering Yemen (Jazan, Asir lowlands; Sep–Jan peak). None in Riyadh, Jeddah, Mecca, Medina, or Ta\'if.',
        'จังหวัดทางตะวันตกเฉียงใต้ติดเยเมน (ที่ลุ่ม Jazan และ Asir) ไม่มีความเสี่ยงในริยาด เจดดาห์ มักกะฮ์ มะดีนะฮ์ หรือฏออิฟ')
    },
    'United Arab Emirates': {
      th: 'สหรัฐอาหรับเอมิเรตส์', reg: 'mena', ll: [54.4, 24.3], yfFromRisk: 1, rabies: 1, hepaLow: 1
    },
    'Qatar': {
      th: 'กาตาร์', reg: 'mena', ll: [51.2, 25.3], yfFromRisk: 1, rabies: 1, hepaLow: 1
    },
    'Israel': {
      th: 'อิสราเอล', reg: 'mena', ll: [35.0, 31.5], rabies: 1, hepaLow: 1
    },
    'Jordan': {
      th: 'จอร์แดน', reg: 'mena', ll: [36.5, 31.2], yfFromRisk: 1, typhoid: 'mod', rabies: 1
    },
    'Türkiye': {
      th: 'ตุรกี', reg: 'mena', ll: [35.2, 39.0], typhoid: 'mod', rabies: 1
    },
    'Egypt': {
      th: 'อียิปต์', reg: 'mena', ll: [30.8, 26.8], yfFromRisk: 1, typhoid: 'mod', rabies: 1
    },
    'Morocco': {
      th: 'โมร็อกโก', reg: 'mena', ll: [-6.8, 31.8], typhoid: 'mod', rabies: 1,
      altitude: bi('High Atlas / Mount Toubkal (4167 m)', 'เทือกเขาไฮแอตลาส / ยอดเขาตูบคาล (4167 ม.)')
    },
    'Iran': {
      th: 'อิหร่าน', reg: 'mena', ll: [53.7, 32.4], yfFromRisk: 1, typhoid: 'mod', rabies: 1,
      malaria: mal('cqr', 1,
        "Recent outbreaks in Sistan-Baluchestan near the Pakistan border (prophylaxis advised there). Other former transmission areas: mosquito avoidance only.",
        "มีการระบาดล่าสุดใน Sistan-Baluchestan ติดชายแดนปากีสถาน (แนะนำกินยาป้องกัน) พื้นที่ที่เคยมีการแพร่เชื้ออื่น: ป้องกันยุงกัดอย่างเดียว")
    },

    // --- Sub-Saharan Africa (17) ---
    'Kenya': {
      th: 'เคนยา', reg: 'af', ll: [37.9, 0.5], yf: 'recommended', yfFromRisk: 1, meningo: 'belt', typhoid: 'mod', rabies: 1,
      yfNote: bi(
        'Recommended for most areas (age ≥9 mo); generally not needed for trips limited to Nairobi, Mombasa, or Kilifi/Kwale/Lamu coast.',
        'แนะนำในพื้นที่ส่วนใหญ่ (อายุ ≥9 เดือน) มักไม่จำเป็นหากเดินทางเฉพาะไนโรบี มอมบาซา หรือชายฝั่ง Kilifi/Kwale/Lamu'),
      altitude: bi('Mount Kenya (5199 m)', 'ยอดเขาเคนยา (5199 ม.)'),
      malaria: mal('cqr', 0,
        'Most areas below 2500 m including safari parks and coast. Minimal/none in central Nairobi and highlands >2500 m.',
        'พื้นที่ส่วนใหญ่ต่ำกว่า 2500 ม. รวมอุทยานซาฟารีและชายฝั่ง ความเสี่ยงต่ำมาก/ไม่มีในใจกลางไนโรบีและที่สูง >2500 ม.')
    },
    'Tanzania': {
      th: 'แทนซาเนีย', reg: 'af', ll: [35.0, -6.4], yfFromRisk: 1, meningo: 'belt', typhoid: 'mod', rabies: 1,
      altitude: bi('Mount Kilimanjaro (5895 m)', 'ยอดเขาคิลิมันจาโร (5895 ม.)'),
      malaria: mal('cqr', 0,
        'All areas below 1800 m, including Dar es Salaam, Serengeti, and Zanzibar.',
        'ทุกพื้นที่ต่ำกว่า 1800 ม. รวมทั้งดาร์เอสซาลาม เซเรนเกตี และแซนซิบาร์')
    },
    'Uganda': {
      th: 'ยูกันดา', reg: 'af', ll: [32.3, 1.4], yf: 'required', meningo: 'belt', typhoid: 'mod', rabies: 1,
      altitude: bi('Rwenzori Mountains (>4500 m)', 'เทือกเขารูเวนโซรี (>4500 ม.)'),
      malaria: mal('cqr', 0,
        'All areas year-round including Kampala and Entebbe.',
        'ทุกพื้นที่ตลอดปี รวมทั้งกัมปาลาและเอนเทบเบ')
    },
    'Rwanda': {
      th: 'รวันดา', reg: 'af', ll: [29.9, -1.9], yfFromRisk: 1, meningo: 'belt', typhoid: 'mod', rabies: 1,
      malaria: mal('cqr', 0,
        'All areas year-round including Kigali.',
        'ทุกพื้นที่ตลอดปี รวมทั้งกรุงคิกาลี')
    },
    'Ethiopia': {
      th: 'เอธิโอเปีย', reg: 'af', ll: [39.5, 9.0], yf: 'recommended', yfFromRisk: 1, meningo: 'belt', typhoid: 'mod', rabies: 1,
      yfNote: bi(
        'Recommended for all areas except Afar and Somali provinces (age ≥9 mo).',
        'แนะนำในเกือบทุกพื้นที่ ยกเว้นจังหวัด Afar และ Somali (อายุ ≥9 เดือน)'),
      altitude: bi('Simien & Bale Mountains (>3500 m); Addis Ababa (2400 m)', 'เทือกเขาซิเมียนและบาเล (>3500 ม.); แอดดิสอาบาบา (2400 ม.)'),
      malaria: mal('cqr', 0,
        "All areas below 2500 m, including Addis Ababa.",
        "ทุกพื้นที่ต่ำกว่า 2500 ม. รวมกรุงแอดดิสอาบาบา")
    },
    'Nigeria': {
      yfNote: bi('Recommended for all travelers aged ≥9 months.', 'แนะนำสำหรับผู้เดินทางทุกคนที่มีอายุ ≥9 เดือน'),
      th: 'ไนจีเรีย', reg: 'af', ll: [8.7, 9.1], yfFromRisk: 1, yf: 'recommended', meningo: 'belt', typhoid: 'mod', rabies: 1,
      malaria: mal('cqr', 0, 'All areas year-round including Lagos and Abuja.', 'ทุกพื้นที่ตลอดปี รวมทั้งเลกอสและอาบูจา')
    },
    'Ghana': {
      th: 'กานา', reg: 'af', ll: [-1.2, 7.9], yf: 'required', meningo: 'belt', typhoid: 'mod', rabies: 1,
      malaria: mal('cqr', 0, 'All areas year-round, including Accra.', 'ทุกพื้นที่ตลอดปี รวมทั้งกรุงอักกรา')
    },
    'Senegal': {
      th: 'เซเนกัล', reg: 'af', ll: [-14.5, 14.5], yf: 'recommended', yfFromRisk: 1, meningo: 'belt', typhoid: 'mod', rabies: 1,
      yfNote: bi('Recommended for all travelers aged ≥9 months.', 'แนะนำสำหรับผู้เดินทางทุกคนที่มีอายุ ≥9 เดือน'),
      malaria: mal('cqr', 0, 'All areas year-round including Dakar.', 'ทุกพื้นที่ตลอดปี รวมทั้งกรุงดาการ์')
    },
    "Côte d'Ivoire": {
      th: 'โกตดิวัวร์', reg: 'af', ll: [-5.5, 7.5], yf: 'required', meningo: 'belt', typhoid: 'mod', rabies: 1,
      malaria: mal('cqr', 0, 'All areas year-round including Abidjan.', 'ทุกพื้นที่ตลอดปี รวมทั้งอาบีจาน')
    },
    'Cameroon': {
      th: 'แคเมอรูน', reg: 'af', ll: [12.4, 5.9], yf: 'required', meningo: 'belt', typhoid: 'mod', rabies: 1,
      malaria: mal('cqr', 0, 'All areas year-round including Yaoundé and Douala.', 'ทุกพื้นที่ตลอดปี รวมทั้งยาอุนเดและดูอาลา')
    },
    'DR Congo': {
      th: 'สาธารณรัฐประชาธิปไตยคองโก', reg: 'af', ll: [23.5, -2.8], yf: 'required', meningo: 'belt', typhoid: 'mod', rabies: 1,
      malaria: mal('cqr', 0, 'All areas year-round, including Kinshasa.', 'ทุกพื้นที่ตลอดปี รวมทั้งกรุงกินชาซา')
    },
    'Zambia': {
      th: 'แซมเบีย', reg: 'af', ll: [27.8, -13.1], yfFromRisk: 1, typhoid: 'mod', rabies: 1,
      malaria: mal('cqr', 0, 'All areas year-round including Lusaka and Livingstone (Victoria Falls).', 'ทุกพื้นที่ตลอดปี รวมทั้งลูซากาและลิวิงสโตน (น้ำตกวิกตอเรีย)')
    },
    'Zimbabwe': {
      th: 'ซิมบับเว', reg: 'af', ll: [29.9, -19.0], yfFromRisk: 1, typhoid: 'mod', rabies: 1,
      malaria: mal('cqr', 0,
        "All areas.",
        "ทุกพื้นที่")
    },
    'Botswana': {
      th: 'บอตสวานา', reg: 'af', ll: [24.7, -22.3], yfFromRisk: 1, typhoid: 'mod', rabies: 1,
      malaria: mal('cqr', 1,
        "Northern and central districts including Chobe, Okavango, Ngamiland, Boteti, Tutume and North-East (including Francistown). None in Gaborone.",
        "เขตเหนือและกลาง ได้แก่ Chobe, Okavango, Ngamiland, Boteti, Tutume และ North-East (รวมเมือง Francistown) ไม่มีความเสี่ยงในกาโบโรเน")
    },
    'Namibia': {
      th: 'นามิเบีย', reg: 'af', ll: [17.1, -22.0], yfFromRisk: 1, typhoid: 'mod', rabies: 1,
      malaria: mal('cqr', 1,
        "Kavango East and West, Kunene, Ohangwena, Omaheke, Omusati, Oshana, Oshikoto, Otjozondjupa and Zambezi; rare elsewhere. None in Windhoek.",
        "Kavango ตะวันออกและตะวันตก, Kunene, Ohangwena, Omaheke, Omusati, Oshana, Oshikoto, Otjozondjupa และ Zambezi พบน้อยในพื้นที่อื่น ไม่มีความเสี่ยงในวินด์ฮุก")
    },
    'South Africa': {
      th: 'แอฟริกาใต้', reg: 'af', ll: [25.0, -29.0], yfFromRisk: 1, typhoid: 'mod', rabies: 1,
      malaria: mal('cqr', 1,
        "Areas bordering Mozambique and Zimbabwe: uMkhanyakude (also King Cetshwayo and Zululand, few cases), Mopani and Vhembe (few cases in Capricorn, Sekhukhune, Waterberg), Ehlanzeni and Kruger National Park.",
        "พื้นที่ติดโมซัมบิกและซิมบับเว: uMkhanyakude (King Cetshwayo และ Zululand พบน้อย), Mopani และ Vhembe (Capricorn, Sekhukhune, Waterberg พบน้อย), Ehlanzeni และอุทยาน Kruger")
    },
    'Madagascar': {
      th: 'มาดากัสการ์', reg: 'af', ll: [46.9, -19.0], yfFromRisk: 1, typhoid: 'mod', rabies: 1,
      malaria: mal('cqr', 0,
        'All areas year-round (highest on coasts; lower in central Antananarivo highlands).',
        'ทุกพื้นที่ตลอดปี (สูงสุดบริเวณชายฝั่ง และต่ำกว่าในเขตที่สูงอันตานานาริโว)')
    },

    // --- Europe (10 — major travel & nomad hubs) ---
    'United Kingdom': { th: 'สหราชอาณาจักร', reg: 'eu', ll: [-1.8, 52.8], hepaLow: 1 },
    'France': { th: 'ฝรั่งเศส', reg: 'eu', ll: [2.2, 46.6], hepaLow: 1 },
    'Germany': { th: 'เยอรมนี', reg: 'eu', ll: [10.4, 51.2], hepaLow: 1 },
    'Italy': { th: 'อิตาลี', reg: 'eu', ll: [12.6, 42.5], hepaLow: 1 },
    'Spain': { th: 'สเปน', reg: 'eu', ll: [-3.7, 40.4], hepaLow: 1 },
    'Switzerland': {
      th: 'สวิตเซอร์แลนด์', reg: 'eu', ll: [8.2, 46.8], hepaLow: 1,
      altitude: bi('Alpine huts / Jungfraujoch & Zermatt excursions (>3000 m)', 'กระท่อมบนเทือกเขาแอลป์ / ยุงเฟรายอคและแซร์มัท (>3000 ม.)')
    },
    'Netherlands': { th: 'เนเธอร์แลนด์', reg: 'eu', ll: [5.3, 52.2], hepaLow: 1 },
    'Sweden': { th: 'สวีเดน', reg: 'eu', ll: [15.5, 62.0], hepaLow: 1 },
    'Greece': { th: 'กรีซ', reg: 'eu', ll: [22.0, 39.2], hepaLow: 1 },
    'Russia': { th: 'รัสเซีย', reg: 'eu', ll: [37.6, 55.8], je: 1, rabies: 1 },

    // --- Americas & Caribbean (15) ---
    'United States': {
      th: 'สหรัฐอเมริกา', reg: 'am', ll: [-98.5, 39.8], hepaLow: 1,
      altitude: bi('Colorado Rockies resort towns (2500–3500 m)', 'เมืองสกีรีสอร์ตเทือกเขาร็อกกี รัฐโคโลราโด (2500–3500 ม.)')
    },
    'Canada': { th: 'แคนาดา', reg: 'am', ll: [-106.0, 56.0], hepaLow: 1 },
    'Mexico': {
      th: 'เม็กซิโก', reg: 'am', ll: [-102.0, 23.0], typhoid: 'mod',
      malaria: mal('cqs', 1,
        "Campeche, Chiapas and southern Chihuahua (prophylaxis advised there); rare in Oaxaca, Sinaloa, Sonora and Tabasco. None along the US border. Elsewhere: mosquito avoidance only.",
        "Campeche, Chiapas และตอนใต้ของ Chihuahua (แนะนำกินยาป้องกัน) พบน้อยใน Oaxaca, Sinaloa, Sonora และ Tabasco ไม่มีความเสี่ยงแนวชายแดนสหรัฐฯ พื้นที่อื่น: ป้องกันยุงกัดอย่างเดียว")
    },
    'Guatemala': {
      th: 'กัวเตมาลา', reg: 'am', ll: [-90.2, 15.5], yfFromRisk: 1, typhoid: 'mod', rabies: 1,
      malaria: mal('cqs', 1,
        "Alta Verapaz, Baja Verapaz, Escuintla, Izabal and Petén (prophylaxis advised there). None in Guatemala City, Antigua or Lake Atitlán. Elsewhere: mosquito avoidance only.",
        "Alta Verapaz, Baja Verapaz, Escuintla, Izabal และ Petén (แนะนำกินยาป้องกัน) ไม่มีความเสี่ยงในกัวเตมาลาซิตี แอนติกัว และทะเลสาบอาติตลัน พื้นที่อื่น: ป้องกันยุงกัดอย่างเดียว")
    },
    'Costa Rica': {
      th: 'คอสตาริกา', reg: 'am', ll: [-84.0, 9.9], yfFromRisk: 1, typhoid: 'mod',
      malaria: mal('cqs', 1,
        "Alajuela and Limón provinces (prophylaxis advised there). Elsewhere: mosquito avoidance only.",
        "จังหวัด Alajuela และ Limón (แนะนำกินยาป้องกัน) พื้นที่อื่น: ป้องกันยุงกัดอย่างเดียว")
    },
    'Panama': {
      th: 'ปานามา', reg: 'am', ll: [-80.0, 8.6], yf: 'recommended', yfFromRisk: 1, typhoid: 'mod',
      yfNote: bi(
        'Recommended east of the Canal Zone (Darién, Guna Yala, eastern Panamá); not needed for Panama City or Canal Zone.',
        'แนะนำเฉพาะฝั่งตะวันออกของเขตคลองปานามา (Darién, Guna Yala) ไม่จำเป็นสำหรับปานามาซิตีหรือเขตคลองปานามา'),
      malaria: mal('cqr', 1,
        "Darién, Emberá, Kuna Yala and Panamá provinces (chloroquine-resistant); Bocas del Toro, Chiriquí, Colón, Ngäbe-Buglé, Panamá Oeste and Veraguas (chloroquine may be used). None in Panama City or the Canal Zone. Elsewhere: mosquito avoidance only.",
        "Darién, Emberá, Kuna Yala และจังหวัด Panamá (ดื้อ Chloroquine); Bocas del Toro, Chiriquí, Colón, Ngäbe-Buglé, Panamá Oeste และ Veraguas (ใช้ Chloroquine ได้) ไม่มีความเสี่ยงในปานามาซิตีและเขตคลองปานามา พื้นที่อื่น: ป้องกันยุงกัดอย่างเดียว")
    },
    'Dominican Republic': {
      th: 'สาธารณรัฐโดมินิกัน', reg: 'am', ll: [-70.2, 18.9], typhoid: 'mod', rabies: 1,
      malaria: mal('cqs', 0,
        "Azua, Elías Piña, La Altagracia, San Juan and Santo Domingo provinces, including resort areas (prophylaxis advised there). Elsewhere: mosquito avoidance only.",
        "จังหวัด Azua, Elías Piña, La Altagracia, San Juan และ Santo Domingo รวมพื้นที่รีสอร์ต (แนะนำกินยาป้องกัน) พื้นที่อื่น: ป้องกันยุงกัดอย่างเดียว")
    },
    'Haiti': {
      th: 'เฮติ', reg: 'am', ll: [-72.3, 19.0], yfFromRisk: 1, typhoid: 'mod', rabies: 1,
      malaria: mal('cqs', 0, 'All areas year-round, including Port-au-Prince.', 'ทุกพื้นที่ตลอดปี รวมทั้งกรุงปอร์โตแปรงซ์')
    },
    'Colombia': {
      th: 'โคลอมเบีย', reg: 'am', ll: [-74.1, 4.6], yf: 'recommended', typhoid: 'mod', rabies: 1,
      yfNote: bi(
        'Recommended for most areas below 2300 m; not needed for trips limited to Bogotá, Medellín, Cali, Cartagena, or San Andrés.',
        'แนะนำในพื้นที่ส่วนใหญ่ต่ำกว่า 2300 ม. ไม่จำเป็นหากเดินทางเฉพาะโบโกตา เมเดยิน กาลี การ์ตาเฮนา หรือเกาะซานอันเดรส'),
      altitude: bi('Bogotá (2640 m)', 'กรุงโบโกตา (2640 ม.)'),
      malaria: mal('cqr', 1,
        'Rural/jungle areas below 1700 m (Pacific coast, Amazon, Orinoco). None in Bogotá, Medellín, or Cartagena.',
        'พื้นที่ชนบท/ป่าต่ำกว่า 1700 ม. ไม่มีความเสี่ยงในโบโกตา เมเดยิน หรือการ์ตาเฮนา')
    },
    'Ecuador': {
      th: 'เอกวาดอร์', reg: 'am', ll: [-78.5, -1.8], yf: 'recommended', yfFromRisk: 1, typhoid: 'mod', rabies: 1,
      yfNote: bi(
        'Recommended for Amazon provinces east of the Andes (<2300 m); not needed for Quito, Cuenca, or the Galápagos Islands.',
        'แนะนำสำหรับจังหวัดลุ่มน้ำแอมะซอนตะวันออกของแอนดีส (<2300 ม.) ไม่จำเป็นสำหรับกีโต กูเองกา หรือหมู่เกาะกาลาปากอส'),
      altitude: bi('Quito (2850 m), Cotopaxi (>4500 m)', 'กรุงกีโต (2850 ม.), ภูเขาไฟโคโตปักซี (>4500 ม.)'),
      malaria: mal('cqr', 1,
        "Below 1500 m in Cotopaxi, Esmeraldas, Morona-Santiago, Orellana, Pastaza and Sucumbíos (prophylaxis advised there). None in Quito, Guayaquil or Galápagos. Elsewhere: mosquito avoidance only.",
        "ต่ำกว่า 1500 ม. ในจังหวัด Cotopaxi, Esmeraldas, Morona-Santiago, Orellana, Pastaza และ Sucumbíos (แนะนำกินยาป้องกัน) ไม่มีความเสี่ยงในกีโต กวายากิล และกาลาปากอส พื้นที่อื่น: ป้องกันยุงกัดอย่างเดียว")
    },
    'Peru': {
      th: 'เปรู', reg: 'am', ll: [-75.5, -10.0], yf: 'recommended', typhoid: 'mod', rabies: 1,
      yfNote: bi(
        'Recommended for jungle areas east of the Andes below 2300 m; not needed if visiting only Lima, Cusco, Machu Picchu, or Inca Trail.',
        'แนะนำสำหรับพื้นที่ป่าตะวันออกของเทือกเขาแอนดีสต่ำกว่า 2300 ม. ไม่จำเป็นหากเที่ยวเฉพาะลิมา กุสโก มาชูปิกชู หรือ Inca Trail'),
      altitude: bi('Cusco (3400 m), Lake Titicaca (3800 m)', 'กุสโก (3400 ม.), ทะเลสาบติติกากา (3800 ม.)'),
      malaria: mal('cqr', 1,
        "Below 2500 m east of the Andes, including Iquitos and Puerto Maldonado (prophylaxis advised there). None in Lima, Arequipa, Cusco, Machu Picchu or Lake Titicaca. Elsewhere: mosquito avoidance only.",
        "ต่ำกว่า 2500 ม. ฝั่งตะวันออกของแอนดีส รวมอีกิโตสและเปอร์โตมัลโดนาโด (แนะนำกินยาป้องกัน) ไม่มีความเสี่ยงในลิมา อาเรกีปา กุสโก มาชูปิกชู และทะเลสาบติติกากา พื้นที่อื่น: ป้องกันยุงกัดอย่างเดียว")
    },
    'Bolivia': {
      th: 'โบลิเวีย', reg: 'am', ll: [-64.5, -17.0], yf: 'recommended', yfFromRisk: 1, typhoid: 'mod', rabies: 1,
      yfNote: bi(
        'Recommended for areas east of the Andes below 2300 m; not needed for itineraries limited to La Paz, Sucre, or Uyuni.',
        'แนะนำสำหรับพื้นที่ตะวันออกของแอนดีสต่ำกว่า 2300 ม. ไม่จำเป็นหากเดินทางเฉพาะลาปาซ ซูเกร หรืออูยูนิ'),
      altitude: bi('La Paz (3640 m), Salar de Uyuni (3650 m)', 'ลาปาซ (3640 ม.), ทะเลเกลืออูยูนิ (3650 ม.)'),
      malaria: mal('cqr', 1,
        "All areas below 2500 m. None in La Paz.",
        "ทุกพื้นที่ต่ำกว่า 2500 ม. ไม่มีความเสี่ยงในลาปาซ")
    },
    'Brazil': {
      th: 'บราซิล', reg: 'am', ll: [-51.0, -11.0], yf: 'recommended', typhoid: 'mod', rabies: 1,
      yfNote: bi(
        'Recommended for most states (age ≥9 mo) including Rio, São Paulo, Iguaçu Falls, and Amazon; not needed for Fortaleza, Recife, Natal, Salvador.',
        'แนะนำในรัฐส่วนใหญ่ (อายุ ≥9 เดือน) รวมริโอ เซาเปาโล น้ำตกอีกวาซู และลุ่มน้ำแอมะซอน ไม่จำเป็นสำหรับ Fortaleza, Recife, Salvador'),
      malaria: mal('cqr', 1,
        "All of Acre, Amapá, Amazonas, Rondônia and Roraima; also Maranhão, Mato Grosso and Pará (rare in their capitals); rare rural foci in some other states. None in Brasília, Rio de Janeiro city, São Paulo city or Iguaçu Falls.",
        "ทุกพื้นที่ของรัฐ Acre, Amapá, Amazonas, Rondônia และ Roraima รวมถึง Maranhão, Mato Grosso และ Pará (พบน้อยในเมืองหลวงของรัฐ) พบประปรายในชนบทของบางรัฐ ไม่มีความเสี่ยงในบราซิเลีย เมืองริโอ เมืองเซาเปาโล และน้ำตกอีกวาซู")
    },
    'Argentina': {
      th: 'อาร์เจนตินา', reg: 'am', ll: [-64.0, -34.0], yf: 'recommended', typhoid: 'mod',
      yfNote: bi(
        'Recommended only for Misiones and Corrientes provinces (including Iguazú Falls); not needed for Buenos Aires, Mendoza, or Patagonia.',
        'แนะนำเฉพาะจังหวัด Misiones และ Corrientes (รวมน้ำตกอีกวาซู) ไม่จำเป็นสำหรับบัวโนสไอเรส เมนโดซา หรือปาตาโกเนีย'),
      altitude: bi('Northwest Andes / Salta-Jujuy (>3500 m)', 'แอนดีสตะวันตกเฉียงเหนือ / ซัลตา-ฆูฆุย (>3500 ม.)')
    },
    'Chile': {
      th: 'ชิลี', reg: 'am', ll: [-71.0, -33.5], hepaLow: 1,
      altitude: bi('Atacama highlands & Lauca (>3500 m)', 'ที่ราบสูงอาตากามาและอุทยานเลากา (>3500 ม.)')
    },

    // --- Oceania (4) ---
    'Australia': { th: 'ออสเตรเลีย', reg: 'oc', ll: [134.0, -25.0], yfFromRisk: 1, je: 1, hepaLow: 1 },
    'New Zealand': { th: 'นิวซีแลนด์', reg: 'oc', ll: [172.5, -41.5], hepaLow: 1 },
    'Papua New Guinea': {
      th: 'ปาปัวนิวกินี', reg: 'oc', ll: [145.0, -6.0], yfFromRisk: 1, typhoid: 'mod', je: 1,
      malaria: mal('cqr', 0,
        "All areas below 2000 m, including Port Moresby.",
        "ทุกพื้นที่ต่ำกว่า 2000 ม. รวมทั้งพอร์ตมอร์สบี")
    },
    'Fiji': { th: 'ฟิจิ', reg: 'oc', ll: [178.0, -17.8], yfFromRisk: 1, typhoid: 'mod' },
    'Hawaii (US)': {
      th: 'ฮาวาย (สหรัฐอเมริกา)', reg: 'oc', ll: [-156.3, 20.8], hepaLow: 1,
      altitude: bi('Mauna Kea summit (4207 m — rapid 2-hour sea-level ascent)', 'ยอดเขาเมานาเคอา (4207 ม. — ขึ้นจากระดับน้ำทะเลเร็วใน 2 ชม.)')
    },
    'French Guiana': {
      th: 'เฟรนช์เกียนา', reg: 'am', ll: [-53.1, 4.0], yf: 'required', typhoid: 'mod', rabies: 1,
      malaria: mal('cqr', 1,
        "Gold-mining areas, mainly communes near the Brazil and Suriname borders (Régina, Saint-Georges-de-l’Oyapock), also Kourou, Matoury and Saint-Élie. None in Cayenne city or the coast west of Kourou.",
        "พื้นที่เหมืองทอง โดยเฉพาะแถบชายแดนบราซิลและซูรินาม (Régina, Saint-Georges-de-l’Oyapock) และ Kourou, Matoury, Saint-Élie ไม่มีความเสี่ยงในเมือง Cayenne และชายฝั่งตะวันตกของ Kourou")
    }
  };

  // CDC Yellow Book country table: transmission areas for countries without a curated entry
  const ALL = bi('All areas.', 'ทุกพื้นที่');
  const below = (m) => bi(`All areas below ${m} m.`, `ทุกพื้นที่ต่ำกว่า ${m} ม.`);
  const MAL_AREAS = {
    AF: bi('All areas below 2500 m (April–December).', 'ทุกพื้นที่ต่ำกว่า 2500 ม. (เม.ย.–ธ.ค.)'),
    ER: bi('All areas below 2200 m. None in Asmara.', 'ทุกพื้นที่ต่ำกว่า 2200 ม. ไม่มีความเสี่ยงในกรุงแอสมารา'),
    GY: bi('All areas; rare in Georgetown and New Amsterdam (mosquito avoidance only there).', 'ทุกพื้นที่ พบน้อยในจอร์จทาวน์และ New Amsterdam (ป้องกันยุงกัดอย่างเดียว)'),
    HN: bi('Throughout the country including Roatán and the Bay Islands. None in San Pedro Sula or Tegucigalpa.', 'ทั่วประเทศรวมเกาะ Roatán และ Bay Islands ไม่มีความเสี่ยงใน San Pedro Sula และเตกูซิกัลปา'),
    MR: bi('All areas except Dakhlet Nouadhibou and Tiris Zemmour.', 'ทุกพื้นที่ ยกเว้น Dakhlet Nouadhibou และ Tiris Zemmour'),
    NI: bi('North and South Caribbean Coast autonomous regions (prophylaxis advised there); rare elsewhere (mosquito avoidance only). None in Managua.', 'เขตปกครองตนเองชายฝั่งแคริบเบียนเหนือและใต้ (แนะนำกินยาป้องกัน) พื้นที่อื่นพบน้อย (ป้องกันยุงกัดอย่างเดียว) ไม่มีความเสี่ยงในมานากัว'),
    SZ: bi('Eastern areas bordering Mozambique and South Africa: all of Lubombo and the eastern halves of Hhohho, Manzini and Shiselweni.', 'พื้นที่ตะวันออกติดโมซัมบิกและแอฟริกาใต้: Lubombo ทั้งหมด และครึ่งตะวันออกของ Hhohho, Manzini และ Shiselweni'),
    VE: bi('All areas below 1700 m, and Angel Falls.', 'ทุกพื้นที่ต่ำกว่า 1700 ม. และน้ำตกแองเจล'),
    YE: below(2500)
  };
  'AO BF BI BJ CF CG DJ GA GM GN GQ GW KM LR ML MW MZ NE SB SD SL SO SS ST TD TG VU'.split(' ').forEach((k) => { MAL_AREAS[k] = ALL; });

  function climateZone(lat) {
    const a = Math.abs(lat);
    if (a <= 23.5) return 'tropical';
    if (a <= 35) return 'subtropical';
    if (a <= 60) return 'temperate';
    return 'subarctic';
  }

  // Climate / epidemiologic latitude bands highlighted when a country is clicked
  const CLIMATE_ZONES = {
    tropical: {
      bands: [[23.5, -23.5]],
      fillLight: 'rgba(16,185,129,0.16)', fillDark: 'rgba(16,185,129,0.20)',
      stroke: '#10b981',
      chip: 'border-emerald-200 bg-emerald-50 text-emerald-700',
      label: bi('Tropical Zone (23.5°N–23.5°S)', 'เขตร้อน — Tropical (23.5°N–23.5°S)'),
      desc: bi(
        'Year-round vector-borne transmission (malaria, dengue, chikungunya, yellow fever, JE) with rainy-season surges.',
        'โรคติดต่อนำโดยแมลงแพร่เชื้อได้ตลอดปี (มาลาเรีย ไข้เลือดออก ชิคุนกุนยา ไข้เหลือง JE) และสูงขึ้นในฤดูฝน')
    },
    subtropical: {
      bands: [[35, 23.5], [-23.5, -35]],
      fillLight: 'rgba(245,158,11,0.15)', fillDark: 'rgba(245,158,11,0.18)',
      stroke: '#f59e0b',
      chip: 'border-amber-200 bg-amber-50 text-amber-700',
      label: bi('Subtropical Zone (23.5°–35° N/S)', 'เขตกึ่งร้อน — Subtropical (23.5°–35° N/S)'),
      desc: bi(
        'Seasonal mosquito/arbovirus activity (warm/monsoon months) and focal malaria or enteric risk depending on elevation.',
        'โรคจากยุงและไวรัสตามฤดูกาล (ช่วงอากาศร้อน/มรสุม) และความเสี่ยงมาลาเรียหรือโรคทางเดินอาหารเฉพาะพื้นที่')
    },
    temperate: {
      bands: [[60, 35], [-35, -60]],
      fillLight: 'rgba(14,165,233,0.14)', fillDark: 'rgba(56,189,248,0.18)',
      stroke: '#0ea5e9',
      chip: 'border-sky-200 bg-sky-50 text-sky-700',
      label: bi('Temperate Zone (35°–60° N/S)', 'เขตอบอุ่น — Temperate (35°–60° N/S)'),
      desc: bi(
        'Minimal or no malaria; focus on routine vaccines, seasonal influenza, and outdoor tick-borne (TBE/Lyme) precautions.',
        'ความเสี่ยงมาลาเรียต่ำมากหรือไม่มี เน้นวัคซีนพื้นฐาน ไข้หวัดใหญ่ตามฤดูกาล และการป้องกันเห็บเมื่อเดินป่า')
    },
    subarctic: {
      bands: [[85, 60], [-60, -85]],
      fillLight: 'rgba(139,92,246,0.14)', fillDark: 'rgba(167,139,250,0.20)',
      stroke: '#8b5cf6',
      chip: 'border-violet-200 bg-violet-50 text-violet-700',
      label: bi('Subarctic / Polar (>60° N/S)', 'เขตกึ่งขั้วโลก — Subarctic (>60° N/S)'),
      desc: bi(
        'No tropical vector-borne transmission; focus on routine immunizations, cold-injury preparedness, and remote medical evacuation.',
        'ไม่มีโรคติดเชื้อเขตร้อนที่มียุงเป็นพาหะ เน้นวัคซีนพื้นฐาน การเตรียมพร้อมสภาพอากาศหนาวจัด และการส่งต่อจากพื้นที่ห่างไกล')
    }
  };

  // Merge all 205 baseline countries/territories (window.WORLD_BASE) with 82 curated sub-national overrides
  const COUNTRIES = {};
  const baseRows = (typeof window !== 'undefined' && window.WORLD_BASE) ? Object.values(window.WORLD_BASE) : [];
  if (baseRows.length) {
    baseRows.forEach((b) => {
      const cur = CURATED[b.en] || null;
      const ll = (cur && cur.ll) ? cur.ll : b.ll;
      const entry = {
        iso: b.iso,
        th: (cur && cur.th) ? cur.th : b.th,
        reg: (cur && cur.reg) ? cur.reg : b.reg,
        ll,
        pin: b.pin || 0,
        zone: climateZone(ll[1]),
        curated: !!cur
      };
      if (cur) {
        if (cur.yf) entry.yf = cur.yf;
        if (cur.yfNote) entry.yfNote = cur.yfNote;
        if (cur.yfFromRisk) entry.yfFromRisk = cur.yfFromRisk;
        if (cur.meningo) entry.meningo = cur.meningo;
        if (cur.typhoid || b.typhoid) entry.typhoid = cur.typhoid || b.typhoid;
        if (cur.je) entry.je = cur.je;
        if (cur.rabies) entry.rabies = cur.rabies;
        if (cur.hepaLow) entry.hepaLow = cur.hepaLow;
        if (cur.altitude) entry.altitude = cur.altitude;
        if (cur.malaria) entry.malaria = b.iso === 'BT' ? Object.assign({ avoidOnly: 1 }, cur.malaria) : cur.malaria;
      } else {
        if (b.yf) entry.yf = b.yf;
        if (b.yf === 'recommended') {
          entry.yfNote = bi(
            'Yellow fever endemic — recommended for travelers aged ≥9 months visiting risk areas (verify exact sub-national CDC Yellow Book map).',
            'พื้นที่ประจำถิ่นไข้เหลือง — แนะนำสำหรับผู้เดินทางอายุ ≥9 เดือนในเขตเสี่ยง (ตรวจสอบแผนที่ย่อยใน CDC Yellow Book)');
        }
        if (b.yfFromRisk) entry.yfFromRisk = 1;
        if (b.meningo) entry.meningo = b.meningo;
        if (b.typhoid) entry.typhoid = b.typhoid;
        if (b.je) entry.je = 1;
        if (b.rabies) entry.rabies = 1;
        if (b.hepaLow) entry.hepaLow = 1;
        if (b.malRes) {
          const area = MAL_AREAS[b.iso] || bi('Transmission reported: check the CDC country table.', 'มีรายงานการแพร่เชื้อ: ตรวจสอบตารางรายประเทศของ CDC');
          entry.malaria = mal(b.malRes, 0, area.en, area.th);
        }
      }
      COUNTRIES[b.en] = entry;
    });
  } else {
    Object.keys(CURATED).forEach((k) => {
      COUNTRIES[k] = Object.assign({ zone: climateZone(CURATED[k].ll[1]), curated: true }, CURATED[k]);
    });
  }

  // SVG viewBox presets [x, y, width, height] for full world and region zoom
  const REGION_VIEWBOX = {
    all:  [0, 15, 720, 295],
    sea:  [540, 130, 95, 78],
    ea:   [465, 68, 210, 86],
    sa:   [485, 105, 82, 85],
    mena: [325, 92, 185, 78],
    af:   [310, 128, 174, 128],
    eu:   [315, 36, 155, 82],
    am:   [105, 30, 200, 255],
    oc:   [580, 160, 140, 130]
  };

  function proj(ll) { return [(ll[0] + 180) * 2, (90 - ll[1]) * 2]; }

  function nearestCountry(lon, lat, allowedNames) {
    let best = null, bestD = 10;
    const cos = Math.cos(lat * Math.PI / 180);
    const pool = allowedNames || Object.keys(COUNTRIES);
    pool.forEach((n) => {
      const ll = COUNTRIES[n].ll;
      const d = Math.hypot((ll[0] - lon) * cos, ll[1] - lat);
      if (d < bestD) { bestD = d; best = n; }
    });
    return best;
  }

  function diseasePrevalence(c, id, lang = 'en') {
    const th = lang === 'th';
    const g = (typeof window !== 'undefined' && window.WHO_GHO && c.iso) ? (window.WHO_GHO[c.iso] || {}) : {};
    const fmt = (n) => Number(n).toLocaleString('en-US');

    if (id === 'yf') {
      const imp = !c.yf && g.yf && g.yf[0] > 0 ? (th ? ', นำเข้า' : ', imported') : '';
      const who = g.yf ? ` • ${fmt(g.yf[0])} ${th ? 'ราย' : 'cases'} (WHO ${g.yf[1]}${imp})` : '';
      if (c.yf === 'required') return { tier: 'high', label: (th ? 'ประจำถิ่นสูง (บังคับ IHR)' : 'High / Endemic (IHR)') + who, source: 'WHO' };
      if (c.yf === 'recommended') return { tier: 'mod', label: (th ? 'ประจำถิ่น (แนะนำวัคซีน)' : 'Endemic (vaccine advised)') + who, source: 'WHO' };
      if (c.yfFromRisk) return { tier: 'low', label: (th ? 'ไม่พบในพื้นที่ (ตรวจผ่านแดน)' : 'None locally (IHR transit)') + who, source: 'WHO' };
      return { tier: 'none', label: (th ? 'ไม่มีการแพร่เชื้อ' : 'No transmission') + who, source: 'WHO' };
    }
    if (id === 'malaria') {
      const rate = g.mal ? g.mal[0] : null;
      if (c.malaria) {
        const who = g.mal
          ? (rate > 0 ? ` • ${fmt(rate)}/1,000 ${th ? 'ประชากรเสี่ยง' : 'at risk'} (WHO ${g.mal[1]})` : ` • <0.1/1,000 ${th ? 'ประชากรเสี่ยง' : 'at risk'} (WHO ${g.mal[1]})`)
          : '';
        const tier = rate != null ? (rate >= 50 ? 'high' : rate > 0 ? 'mod' : 'low') : (!c.malaria.urbanFree ? 'high' : 'mod');
        const base = (!c.malaria.urbanFree ? (th ? 'แพร่กระจายกว้าง ' : 'Widespread ') : (th ? 'เฉพาะชนบท/ชายแดน ' : 'Focal / Rural ')) + `(${c.malaria.res.toUpperCase()})`;
        return { tier, label: base + who, source: g.mal ? 'WHO' : 'CDC' };
      }
      return { tier: 'none', label: (th ? 'ปลอดมาลาเรีย' : 'Malaria-free') + (g.mal && g.mal[0] === 0 ? ` • 0/1,000 (WHO ${g.mal[1]})` : ''), source: 'WHO' };
    }
    if (id === 'je') {
      const imp = !c.je && g.je && g.je[0] > 0 ? (th ? ', นำเข้า' : ', imported') : '';
      const who = g.je ? ` • ${fmt(g.je[0])} ${th ? 'ราย' : 'cases'} (WHO ${g.je[1]}${imp})` : '';
      if (c.je) {
        const tier = g.je && g.je[0] >= 100 ? 'high' : 'mod';
        return { tier, label: (th ? 'ประจำถิ่น (ชนบท/ฤดูฝน)' : 'Endemic (rural/seasonal)') + who, source: g.je ? 'WHO' : 'CDC' };
      }
      return { tier: 'none', label: (th ? 'ไม่ใช่เขตประจำถิ่น' : 'Non-endemic') + who, source: 'WHO' };
    }
    if (id === 'typhoid') {
      const src = th ? ' (ระดับ CDC/WHO)' : ' (CDC/WHO tier)';
      if (c.typhoid === 'xdr') return { tier: 'high', label: (th ? 'ความชุกสูงมาก — XDR' : 'High — XDR endemic') + src, source: 'CDC' };
      if (c.typhoid === 'high') return { tier: 'high', label: (th ? 'ความชุกสูง' : 'High endemicity') + src, source: 'CDC' };
      if (c.typhoid === 'mod') return { tier: 'mod', label: (th ? 'ความชุกปานกลาง' : 'Moderate endemicity') + src, source: 'CDC' };
      return { tier: 'low', label: (th ? 'ความชุกต่ำ' : 'Low endemicity') + src, source: 'CDC' };
    }
    if (id === 'rabies') {
      const imp = !c.rabies && g.rab && g.rab[0] > 0 ? (th ? ', นำเข้า/สัตว์ป่า' : ', imported/wildlife') : '';
      const who = g.rab ? ` • ${fmt(g.rab[0])} ${th ? 'เสียชีวิต' : 'deaths'} (WHO ${g.rab[1]}${imp})` : '';
      return c.rabies
        ? { tier: 'high', label: (th ? 'ประจำถิ่น (ในสุนัข)' : 'Endemic (canine)') + who, source: g.rab ? 'WHO' : 'CDC' }
        : { tier: 'none', label: (th ? 'สุนัข: ความเสี่ยงต่ำหรือปลอดโรค' : 'Dog rabies: low-risk or free') + who, source: g.rab ? 'WHO' : 'CDC' };
    }
    if (id === 'meningo') {
      const who = g.men ? ` • ${fmt(g.men[0])} ${th ? 'สงสัยป่วย' : 'suspected'} (WHO ${g.men[1]})` : '';
      if (c.meningo === 'belt') return { tier: 'high', label: (th ? 'ประจำถิ่น (Meningitis Belt)' : 'Endemic (Meningitis Belt)') + who, source: g.men ? 'WHO' : 'CDC' };
      if (c.meningo === 'hajj') return { tier: 'mod', label: (th ? 'ความเสี่ยงพิธีฮัจญ์/ชุมนุม' : 'Hajj / mass gathering') + who, source: 'WHO' };
      return { tier: 'low', label: (th ? 'พบประปราย / ต่ำ' : 'Low / sporadic') + who, source: g.men ? 'WHO' : 'CDC' };
    }
    if (id === 'hepa') {
      const src = th ? ' (ระดับ CDC/WHO)' : ' (CDC/WHO tier)';
      return !c.hepaLow
        ? { tier: 'high', label: (th ? 'ความชุกปานกลาง–สูง' : 'Moderate–High endemicity') + src, source: 'CDC' }
        : { tier: 'low', label: (th ? 'ความชุกต่ำ' : 'Low endemicity') + src, source: 'CDC' };
    }
    return null;
  }

  function vaccines(c, t, p, lang = 'en') {
    const th = lang === 'th';
    const v = [];
    // Minimum ages in years (CDC Yellow Book 2026): HepA and YF 6 mo, typhoid ViCPS 2 yr, MenACWY and IXIARO 2 mo
    const MIN_AGE = { hepa: [0.5, '6 mo', '6 เดือน'], yf: [0.5, '6 mo', '6 เดือน'], typhoid: [2, '2 yr', '2 ปี'], meningo: [2 / 12, '2 mo', '2 เดือน'], je: [2 / 12, '2 mo', '2 เดือน'] };
    const add = (level, id, name, why) => {
      const m = MIN_AGE[id];
      if (m && p.age < m[0] && level !== 'not needed') {
        level = 'underage';
        why = (th ? `อายุต่ำกว่าเกณฑ์ขั้นต่ำ (${m[2]}) ไม่ฉีดวัคซีนนี้ ปรึกษาแพทย์เด็ก/เวชศาสตร์การเดินทางเรื่องการเลื่อนเดินทางและการป้องกันวิธีอื่น`
          : `Below the minimum age (${m[1]}): do not give this vaccine. Discuss delaying travel and other protection with a paediatric or travel specialist.`)
          + (id === 'yf' && c.yf === 'required' ? (th ? ' ประเทศนี้กำหนดใบรับรอง: ขอใบยกเว้นทางการแพทย์' : ' This country has a certificate requirement: arrange a medical waiver.') : '');
      }
      v.push({ level, id, name, why, prev: diseasePrevalence(c, id, lang) });
    };

    add('recommended', 'routine',
      th ? 'Routine Vaccines (วัคซีนพื้นฐาน)' : 'Routine',
      th ? 'ตรวจสอบ MMR, Tdap, Influenza, COVID-19 และ Polio ให้ครบตามเกณฑ์ก่อนเดินทาง'
         : 'Ensure MMR, Tdap, influenza, COVID-19, and polio immunizations are up to date.');

    if (c.hepaLow) {
      add('consider', 'hepa',
        th ? 'Hepatitis A (ไวรัสตับอักเสบเอ)' : 'Hepatitis A',
        th ? 'ความเสี่ยงทางอาหารและน้ำต่ำในประเทศรายได้สูง แนะนำฉีดเก็บตกหากยังไม่เคยมีภูมิคุ้มกัน'
           : 'Low food/water transmission risk in this destination; offer as routine catch-up if not previously immune.');
    } else {
      add('recommended', 'hepa',
        th ? 'Hepatitis A (ไวรัสตับอักเสบเอ)' : 'Hepatitis A',
        th ? 'ติดต่อทางอาหารและน้ำ ฉีด 1 เข็มก่อนเดินทางป้องกันได้ในผู้เดินทางส่วนใหญ่ (อายุ ≥1 ปี; หาก 6–11 เดือนพิจารณาขนาดทารกหรือ IG)'
           : 'Food- and water-borne. One dose before departure protects most travelers (age ≥1 yr; infant dose or immune globulin if 6–11 mo).');
    }

    const yfWarn = (p.immuno
        ? (th ? ' ⚠ วัคซีนเชื้อเป็น: ห้ามฉีดในผู้มีภูมิคุ้มกันบกพร่อง ให้ออกใบรับรองแพทย์ยกเว้น (medical waiver) แทน'
              : ' ⚠ Live vaccine: contraindicated when immunocompromised; issue a medical waiver if certificate required.')
        : p.pregnant
        ? (th ? ' ⚠ วัคซีนเชื้อเป็น: ระวังในหญิงตั้งครรภ์ ฉีดเฉพาะกรณีหลีกเลี่ยงพื้นที่เสี่ยงไม่ได้ มิฉะนั้นออกใบยกเว้น'
              : ' ⚠ Live vaccine: precaution in pregnancy; give only if exposure is unavoidable, otherwise issue a waiver.')
        : '')
      + (p.age < 0.75 ? (th ? ' ⚠ อายุ 6–8 เดือนเป็นข้อควรระวัง ควรเลื่อนหรือเลี่ยงการเดินทางเข้าพื้นที่ไข้เหลือง' : ' ⚠ Age 6–8 mo is a precaution: postpone or avoid travel to yellow fever areas if possible.') : '')
      + (p.age >= 60 ? (th ? ' ⚠ อายุ ≥60 ปี: ข้อควรระวังในการฉีดเข็มแรก (ความเสี่ยงอาการไม่พึงประสงค์รุนแรง YEL-AVD/YEL-AND เพิ่มขึ้นเล็กน้อย)' : ' ⚠ Age ≥60: precaution for first-time dose (small risk of severe viscerotropic/neurotropic adverse events).') : '')
      + (p.depart < 10 ? (th ? ' ⚠ เดินทางใน <10 วัน: ใบรับรอง IHR จะเริ่มมีผลหลังฉีดเข็มแรกครบ 10 วัน' : ' ⚠ Departure <10 days: IHR certificate only becomes valid 10 days after primary vaccination.') : '');

    const yfName = th ? 'Yellow Fever (ไข้เหลือง)' : 'Yellow fever';
    if (c.yf === 'required') {
      add('required', 'yf', yfName,
        (th ? 'ต้องใช้เอกสารรับรองการฉีดวัคซีนเข้าประเทศ (อายุ ≥9 เดือน–1 ปี) ฉีดอย่างน้อย 10 วันก่อนถึง เข็มเดียวคุ้มครองตลอดชีพ'
            : 'Entry certificate required (age ≥9 mo–1 yr). Give ≥10 days before arrival; single dose valid for life.') + yfWarn);
    } else if (c.yf === 'recommended') {
      add('recommended', 'yf', yfName,
        c.yfNote[lang] + (c.yfFromRisk ? (th ? ' และต้องมีใบรับรองหากเดินทางมาจากประเทศเขตติดโรคไข้เหลือง' : ' Certificate also required if arriving from a YF-risk country.') : '') + yfWarn);
    } else if (c.yfFromRisk) {
      add('consider', 'yf', yfName,
        (th ? 'ไม่มีการแพร่โรคในพื้นที่ แต่ต้องแสดงใบรับรองหากเดินทางมาจาก (หรือแวะเปลี่ยนเครื่อง >12 ชม. ใน) ประเทศเขตติดโรคไข้เหลือง'
            : 'No local transmission. Certificate required only if arriving from (or transiting >12 h through) a YF-risk country.') + yfWarn);
    }

    if (c.meningo === 'hajj') {
      const mName = th ? 'Meningococcal ACWY (ไข้กาฬหลังแอ่น 4 สายพันธุ์)' : 'Meningococcal ACWY';
      const mEarly = p.depart < 10 ? (th ? ' ⚠ ต้องฉีดล่วงหน้าอย่างน้อย 10 วันก่อนเข้าประเทศ' : ' ⚠ Certificate requires administration ≥10 days before arrival.') : '';
      if (t.pilgrim && p.age < 1) {
        add('not needed', 'meningo', mName,
          th ? 'ข้อบังคับใบรับรองวัคซีน MenACWY สำหรับพิธีฮัจญ์และอุมเราะห์เริ่มบังคับตั้งแต่อายุ ≥1 ปี (ทารกอายุ <1 ปีได้รับยกเว้นใบรับรอง)'
             : 'Saudi MOH Hajj & Umrah MenACWY entry certificate mandate applies to travelers aged ≥1 year (infants <1 yr are exempt).');
      } else if (t.pilgrim) {
        add('required', 'meningo', mName,
          (th ? 'ข้อบังคับสำหรับผู้ประกอบพิธีฮัจญ์และอุมเราะห์ (อายุ ≥1 ปี): ต้องมีใบรับรองวัคซีน MenACWY ล่วงหน้า ≥10 วัน (ชนิด conjugate มีอายุ 5 ปี; polysaccharide หรือไม่ระบุชนิดมีอายุ 3 ปี)'
              : 'Mandatory entry certificate for Hajj & Umrah pilgrims (age ≥1 yr): MenACWY given ≥10 days before arrival (conjugate valid 5 yr; polysaccharide or unspecified type valid 3 yr).') + mEarly);
      } else {
        add('consider', 'meningo', mName,
          th ? 'บังคับฉีดเฉพาะผู้เดินทางไปประกอบพิธีฮัจญ์หรืออุมเราะห์ (เลือกปุ่มพิธีฮัจญ์/งานชุมนุมด้านบน) ไม่บังคับสำหรับการท่องเที่ยว/ธุรกิจทั่วไป'
             : 'Mandatory if performing Hajj or Umrah (toggle pilgrimage chip above); not required for routine business or tourism.');
      }
    } else if (c.meningo === 'belt') {
      const mName = th ? 'Meningococcal ACWY (ไข้กาฬหลังแอ่น 4 สายพันธุ์)' : 'Meningococcal ACWY';
      const highBelt = !t.rainy || t.rural || t.days >= 30 || t.pilgrim;
      add(highBelt ? 'recommended' : 'consider', 'meningo', mName,
        th ? 'อยู่ในแถบระบาด African Meningitis Belt — ความเสี่ยงสูงสุดในฤดูแล้ง (ธ.ค.–มิ.ย.) การพักระยะยาว หรือคลุกคลีชุมชนท้องถิ่น'
           : 'Located in the Sub-Saharan African meningitis belt — highest risk during the dry season (Dec–Jun), prolonged stays, or close community contact.');
    }

    const tyNote = (p.pregnant || p.immuno)
      ? (th ? ' เลือกชนิดฉีด ViCPS (อายุ ≥2 ปี) ห้ามใช้วัคซีนชนิดกินเชื้อเป็น Ty21a' : ' Use injectable ViCPS (age ≥2 yr), not live oral Ty21a.')
      : '';
    const tyName = th ? 'Typhoid (ไข้ไทฟอยด์)' : 'Typhoid';
    if (c.typhoid === 'xdr') {
      add('recommended', 'typhoid', tyName,
        (th ? 'พบเชื้อดื้อยารุนแรงมาก (XDR Salmonella Typhi) ประจำถิ่นในปากีสถาน แนะนำฉีดวัคซีนให้ผู้เดินทางทุกรายและระวังอาหาร/น้ำดื่มเป็นพิเศษ'
            : 'Extensively drug-resistant (XDR) S. Typhi is endemic in Pakistan — vaccinate all travelers regardless of trip length.') + tyNote);
    } else if (c.typhoid === 'high') {
      add('recommended', 'typhoid', tyName, (th ? 'ความเสี่ยงสูงมากในเอเชียใต้ แม้เดินทางระยะสั้นในเขตเมือง' : 'High risk in South Asia, even for short urban trips.') + tyNote);
    } else if (c.typhoid) {
      add(t.rural || t.days >= 30 ? 'recommended' : 'consider', 'typhoid', tyName,
        (th ? 'ความเสี่ยงสูงขึ้นเมื่อออกชนบท พำนักระยะยาว เยี่ยมญาติ หรือรับประทานอาหารท้องถิ่นทั่วไป'
            : 'Higher risk with rural travel, longer stays, visiting friends/relatives, or street-food exposure.') + tyNote);
    }

    if (c.je) {
      const jeName = th ? 'Japanese Encephalitis (ไข้สมองอักเสบเจอี)' : 'Japanese encephalitis';
      const noLiveJe = p.pregnant || p.immuno;
      const jeLiveNote = noLiveJe
        ? (th ? ' ⚠ เลือกวัคซีนเชื้อตาย IXIARO (JE-VC) เท่านั้น ห้ามใช้วัคซีนเชื้อเป็น CD-JEV / IMOJEV ในหญิงตั้งครรภ์หรือผู้มีภูมิคุ้มกันบกพร่อง'
              : ' ⚠ Use inactivated IXIARO (JE-VC) only; live JE vaccines (CD-JEV / IMOJEV) are contraindicated in pregnancy and immunocompromise.')
        : '';
      const adultShort = p.age >= 18 && p.age <= 65;
      const liveTxt = noLiveJe ? '' : (th ? '; หรือวัคซีนเชื้อเป็นตามอายุที่ขึ้นทะเบียน' : '; or a live JE vaccine where licensed for age');
      const jeShort = p.depart >= 35 ? '' : adultShort
        ? (th ? ' (IXIARO อายุ 18–65 ปี: วันที่ 0 และ 7–28 ควรครบก่อนเดินทางอย่างน้อย 1 สัปดาห์' : ' (IXIARO age 18–65: days 0 and 7–28, finishing at least 1 week before travel') + liveTxt + ')'
        : (th ? ' (IXIARO อายุต่ำกว่า 18 หรือเกิน 65 ปี: วันที่ 0 และ 28' : ' (IXIARO under 18 or over 65: days 0 and 28') + liveTxt + ')';
      if (t.days >= 30) {
        add('recommended', 'je', jeName, (th ? 'พำนัก ≥1 เดือนในประเทศที่มีโรคประจำถิ่น' : 'Stay of ≥1 month in an endemic country.') + jeShort + jeLiveNote);
      } else if (t.rural || t.outdoor) {
        add(t.rainy ? 'recommended' : 'consider', 'je', jeName,
          (th ? 'มีกิจกรรมชนบท/กลางแจ้ง' + (t.rainy ? ' ในฤดูฝน/ฤดูระบาด' : ' (ความเสี่ยงสูงสุดในฤดูฝนใกล้ทุ่งนาและฟาร์มสุกร)')
              : 'Rural/outdoor exposure' + (t.rainy ? ' during transmission season.' : '. Risk is highest in rainy season near rice fields and pig farms.')) + jeShort + jeLiveNote);
      } else if (t.days > 14) {
        add('consider', 'je', jeName, (th ? 'พำนักเกิน 2 สัปดาห์ในประเทศที่มีโรคประจำถิ่น พิจารณาฉีด (IDAT 2569)' : 'Stay over 2 weeks in an endemic country: consider vaccination (IDAT 2026).') + jeShort + jeLiveNote);
      } else {
        add('not needed', 'je', jeName, th ? 'ทริปในเมืองระยะสั้นความเสี่ยงต่ำ เน้นทายากันยุง' : 'Short urban trip: low risk. Use mosquito precautions.');
      }
    }

    if (c.rabies || t.animals) {
      const canineEndemic = !!c.rabies;
      const rec = canineEndemic ? (t.days >= 30 || t.animals || t.remote || p.age < 16) : t.animals;
      const prefix = canineEndemic ? '' : (th ? 'พิษสุนัขบ้าในสุนัขความเสี่ยงต่ำหรือปลอดโรค แนะนำเฉพาะผู้สำรวจถ้ำ/สัมผัสค้างคาวหรือสัตว์ป่าโดยตรง\n' : 'Dog rabies low-risk or free; indicated only for caving, bat handling, or direct wildlife work\n');
      const schedule = p.immuno
        ? (th ? 'ผู้มีภูมิคุ้มกันบกพร่อง: ฉีดเข้ากล้ามเนื้อ 3 ครั้ง วันที่ 0, 7, 21–28 และตรวจภูมิ (ไม่ใช้วิธีฉีดเข้าผิวหนัง)' : 'Immunocompromised: 3 intramuscular doses on days 0, 7, 21–28, then check the titer (not intradermal)')
        : (th ? 'ฉีด 2 ครั้ง วันที่ 0 และ 7 (IDAT 2569; ชนิดฉีดเข้าผิวหนังใช้วันที่ 0 และ 21–28 ได้)\nแนวทางกรมควบคุมโรค 2564 ระบุ 3 ครั้ง วันที่ 0, 7 และ 21 หรือ 28' : '2 doses on days 0 & 7 (IDAT 2026; intradermal may also use days 0 & 21–28)\nThe 2021 Thai DDC guideline lists 3 doses on days 0, 7 and 21 or 28');
      const late = p.depart < 7
        ? (th ? '\nเหลือเวลา <7 วัน ไม่ทันฉีดครบชุดก่อนเดินทาง หากสัมผัสโรคก่อนฉีดครบ ห้ามถือว่ามีภูมิแล้ว ต้องได้รับการประเมินเพื่อรักษาหลังสัมผัสเต็มรูปแบบรวมถึง RIG'
              : '\n<7 days to departure: the series cannot be completed before travel. If exposed before it is complete, do not count as pre-immunised: full post-exposure treatment, including assessment for RIG, is needed')
        : '';
      const wash = th ? '\nหากถูกสัตว์กัด/ข่วน ให้ล้างแผลด้วยสบู่นาน 15 นาทีและพบแพทย์ทันที\n' : '\nAfter any bite or scratch: wash 15 min with soap and seek care urgently\n';
      const after = p.immuno
        ? (th ? 'ภูมิคุ้มกันบกพร่อง (รวม HIV หรือได้ยากดภูมิ): เมื่อสัมผัสโรคต้องรักษาหลังสัมผัสเต็มรูปแบบรวมถึง RIG ทุกกรณี และฉีดวัคซีนเข้ากล้ามเนื้อ แม้เคยฉีดก่อนสัมผัสแล้ว (กรมควบคุมโรค 2564)'
              : 'Immunocompromised (including HIV or immunosuppressants): every exposure needs full post-exposure treatment including RIG, with vaccine given into muscle, even after pre-exposure doses (Thai DDC 2021).')
        : (th ? 'ผู้ที่ฉีดก่อนสัมผัสครบแล้ว (หรือเคยฉีดหลังสัมผัสอย่างน้อย 3 เข็ม หรือเคยมีระดับภูมิ ≥0.5 IU/mL) ฉีดกระตุ้นอย่างเดียว ไม่ต้องให้ RIG\nเข็มกระตุ้น: เข็มสุดท้ายภายใน 6 เดือน ฉีด 1 เข็ม; เกิน 6 เดือน ฉีดวันที่ 0 และ 3 (กรมควบคุมโรค 2564; IDAT 2569)\nCDC นับว่าชุด 2 เข็มคุ้มครอง 3 ปี หากยังมีความเสี่ยงให้ตรวจภูมิหรือฉีดเข็มที่ 3'
              : 'After a completed series (or at least 3 earlier post-exposure doses, or a documented titer ≥0.5 IU/mL): boosters only, no RIG\nBooster: 1 dose if the last dose was within 6 months, otherwise days 0 and 3 (Thai DDC 2021; IDAT 2026)\nCDC counts the 2-dose series for 3 years; if risk continues, check a titer or give a 3rd dose.')
          + (p.pregnant ? (th ? '\nตั้งครรภ์ไม่เป็นข้อห้ามของวัคซีนพิษสุนัขบ้าและ RIG (กรมควบคุมโรค 2564)' : '\nPregnancy is not a contraindication to rabies vaccine or RIG (Thai DDC 2021).') : '');
      add(rec ? 'recommended' : 'consider', 'rabies',
        th ? 'Rabies Pre-Exposure (โรคพิษสุนัขบ้า — ก่อนสัมผัส)' : 'Rabies (pre-exposure)',
        prefix + schedule + late + wash + after);
    }

    if (t.days >= 30) {
      add('consider', 'hepb',
        th ? 'Hepatitis B (ไวรัสตับอักเสบบี)' : 'Hepatitis B',
        th ? 'แนะนำในผู้พำนักระยะยาว หรือมีโอกาสสัมผัสเลือด หัตถการทางการแพทย์ หรือเพศสัมพันธ์'
           : 'Consider for stays ≥1 month or potential blood, medical, tattoo, or sexual exposure.');
    }
    return v;
  }

  const DRUGS = {
    cq: {
      name: 'Chloroquine',
      dose: bi('500 mg salt (300 mg base) once weekly', '500 mg salt (300 mg base) สัปดาห์ละครั้ง'),
      start: bi('1–2 weeks before', '1–2 สัปดาห์ก่อนเข้าพื้นที่'),
      stop: bi('4 weeks after leaving', 'ต่อเนื่อง 4 สัปดาห์หลังออกจากพื้นที่'),
      suit: bi('Safe in pregnancy; CQS zones only', 'ใช้ในหญิงตั้งครรภ์ได้; เฉพาะเขตไม่ดื้อ Chloroquine')
    },
    ap: {
      name: 'Atovaquone-proguanil (Malarone)',
      dose: bi('250/100 mg once daily with food or milky drink', '250/100 mg วันละครั้งพร้อมอาหารหรือนม'),
      start: bi('1–2 days before', '1–2 วันก่อนเข้าพื้นที่'),
      stop: bi('7 days after leaving', 'ต่อเนื่อง 7 วันหลังออกจากพื้นที่'),
      suit: bi('Best for short/last-minute trips; avoid in pregnancy & CrCl <30', 'เหมาะกับทริปสั้น/กระชั้นชิด; เลี่ยงในครรภ์และ CrCl <30')
    },
    doxy: {
      name: 'Doxycycline',
      dose: bi('100 mg once daily upright with water; use sunscreen', '100 mg วันละครั้งพร้อมน้ำมากๆ นั่งตัวตรง และทากันแดด'),
      start: bi('1–2 days before', '1–2 วันก่อนเข้าพื้นที่'),
      stop: bi('4 weeks after leaving', 'ต่อเนื่อง 4 สัปดาห์หลังออกจากพื้นที่'),
      suit: bi('Works in mefloquine-resistant zones & long stays; avoid <8 yr & pregnancy', 'ใช้ได้ในเขตดื้อ Mefloquine และทริปยาว; ห้ามใช้ในครรภ์และเด็ก <8 ปี')
    },
    mef: {
      name: 'Mefloquine',
      dose: bi('250 mg salt (228 mg base) once weekly', '250 mg salt (228 mg base) สัปดาห์ละครั้ง'),
      start: bi('≥2 weeks before', '≥2 สัปดาห์ก่อนเข้าพื้นที่'),
      stop: bi('4 weeks after leaving', 'ต่อเนื่อง 4 สัปดาห์หลังออกจากพื้นที่'),
      suit: bi('Weekly option for long stays & pregnancy; avoid psych/seizure/conduction dx', 'บริหารสัปดาห์ละครั้ง ใช้ในครรภ์ได้; ห้ามใช้ในโรคจิตเวช/ลมชัก/นำไฟฟ้าหัวใจผิดปกติ')
    }
  };

  // CDC Yellow Book 2026, Table 4.10.3 (paediatric prophylaxis); never exceed the adult dose
  const PEDS_DOSE = {
    cq: bi('Child: 5 mg/kg base (8.3 mg/kg salt) once weekly; max 300 mg base (500 mg salt)', 'เด็ก: 5 mg/kg base (8.3 mg/kg salt) สัปดาห์ละครั้ง สูงสุด 300 mg base (500 mg salt)'),
    ap: bi('Child, pediatric tab 62.5/25 mg once daily with food: 5–8 kg ½; >8–10 kg ¾; >10–20 kg 1; >20–30 kg 2; >30–40 kg 3 tabs; >40 kg 1 adult tab. Not for <5 kg', 'เด็ก ใช้เม็ดเด็ก 62.5/25 mg วันละครั้งพร้อมอาหาร: 5–8 กก. ½; >8–10 กก. ¾; >10–20 กก. 1; >20–30 กก. 2; >30–40 กก. 3 เม็ด; >40 กก. ใช้เม็ดผู้ใหญ่ 1 เม็ด ห้ามใช้ <5 กก.'),
    doxy: bi('Child ≥8 yr: 2.2 mg/kg once daily; max 100 mg', 'เด็ก ≥8 ปี: 2.2 mg/kg วันละครั้ง สูงสุด 100 mg'),
    mef: bi('Child, once weekly: ≤9 kg 5 mg/kg salt; >9–19 kg ¼ tab; >19–30 kg ½; >30–45 kg ¾; >45 kg 1 tab (250 mg salt)', 'เด็ก สัปดาห์ละครั้ง: ≤9 กก. 5 mg/kg salt; >9–19 กก. ¼ เม็ด; >19–30 กก. ½; >30–45 กก. ¾; >45 กก. 1 เม็ด (250 mg salt)')
  };

  const BY_RES = { cqs: ['cq', 'ap', 'doxy', 'mef'], cqr: ['ap', 'doxy', 'mef'], mefr: ['ap', 'doxy'] };
  const RES_LABEL = {
    cqs: bi('chloroquine-sensitive', 'ไวต่อยา Chloroquine (CQS)'),
    cqr: bi('chloroquine-resistant P. falciparum', 'ดื้อต่อยา Chloroquine (CQR)'),
    mefr: bi('chloroquine- and mefloquine-resistant P. falciparum', 'ดื้อต่อทั้ง Chloroquine และ Mefloquine (MEFR)')
  };

  function malaria(c, t, p, lang = 'en') {
    const th = lang === 'th';
    const m = c.malaria;
    if (m && m.avoidOnly) {
      return {
        need: false, res: m.res,
        msg: (th ? 'พื้นที่เสี่ยง: ' : 'Risk areas: ') + m.where[lang] + (th ? ' CDC แนะนำป้องกันยุงกัดอย่างเดียว ไม่ต้องกินยาป้องกัน' : ' CDC advises mosquito avoidance only; no chemoprophylaxis.'),
        options: []
      };
    }
    if (!m) {
      return {
        need: false, res: null,
        msg: th ? 'ไม่มีการแพร่เชื้อมาลาเรียในจุดหมายนี้ ไม่ต้องรับประทานยาป้องกัน' : 'No malaria transmission. No chemoprophylaxis needed.',
        options: []
      };
    }
    if (m.urbanFree && !(t.rural || t.outdoor || t.remote)) {
      return {
        need: false, res: m.res,
        msg: (th ? 'พื้นที่เสี่ยง: ' : 'Risk areas: ') + m.where[lang] + (th ? ' หากเดินทางเฉพาะในเมือง/รีสอร์ตที่อยู่นอกพื้นที่เสี่ยงข้างต้น: ป้องกันยุงกัดอย่างเดียว ไม่ต้องกินยาป้องกันมาลาเรีย' : ' For an urban/resort-only itinerary outside the risk areas above: mosquito bite avoidance only, no chemoprophylaxis.'),
        options: []
      };
    }
    const pref = t.days <= 28 ? ['ap', 'doxy', 'cq', 'mef'] : ['cq', 'mef', 'doxy', 'ap'];
    const child = p.age < 15;
    const options = BY_RES[m.res].map((k) => {
      const no = [], caution = [];
      if (k === 'ap') {
        if (p.pregnant) no.push(th ? 'ไม่แนะนำในหญิงตั้งครรภ์' : 'not recommended in pregnancy');
        if (p.renal) no.push('CrCl <30 mL/min');
        if (p.age < 1) caution.push(th ? 'ห้ามใช้หากน้ำหนัก <5 กก.' : 'contraindicated if weight <5 kg');
        if (t.days > 28) caution.push(th ? 'ต้องกินทุกวันและค่าใช้จ่ายสูงเมื่อพำนักระยะยาว' : 'daily dosing and costly for long stays');
      }
      if (k === 'doxy') {
        if (p.pregnant) no.push(th ? 'ตั้งครรภ์' : 'pregnancy');
        if (p.age < 8) no.push(th ? 'อายุ <8 ปี' : 'age <8 years');
      }
      if (k === 'mef') {
        if (p.psych) no.push(th ? 'ประวัติโรคซึมเศร้า/วิตกกังวล/จิตเวช' : 'psychiatric history');
        if (p.seizure) no.push(th ? 'โรคลมชัก' : 'seizure disorder');
        if (p.cardiac) no.push(th ? 'การนำไฟฟ้าหัวใจผิดปกติ' : 'cardiac conduction abnormality');
        if (p.depart < 14) caution.push(th ? 'เดินทางใน <2 สัปดาห์ มีเวลาประเมินผลข้างเคียงน้อย' : 'departure in <2 weeks leaves little time to check tolerance');
      }
      if (k === 'cq' && p.seizure) caution.push(th ? 'อาจลดระดับกั้นการชัก' : 'may lower seizure threshold');
      const d = DRUGS[k];
      return {
        key: k, name: d.name, dose: child ? PEDS_DOSE[k][lang] : d.dose[lang], start: d.start[lang], stop: d.stop[lang], suit: d.suit[lang],
        no, caution, score: no.length * 100 + caution.length * 10 + pref.indexOf(k)
      };
    }).sort((a, b) => a.score - b.score);

    const notes = [];
    if (p.pregnant) notes.push(th ? 'หญิงตั้งครรภ์ควรชะลอการเดินทางเข้าพื้นที่มาลาเรียหากหลีกเลี่ยงได้' : 'Pregnant travelers should defer travel to malarious areas if possible.');
    if (!options.some(o => !o.no.length)) notes.push(th ? 'ไม่มียามาตรฐานที่ใช้ได้: ควรส่งปรึกษาแพทย์เวชศาสตร์การเดินทางหรือทบทวนแผนการเดินทาง' : 'No suitable standard option: refer to a travel medicine specialist or reconsider the trip.');

    return {
      need: true, res: m.res, resLabel: RES_LABEL[m.res][lang],
      msg: (th ? 'พื้นที่เสี่ยง: ' : 'Risk areas: ') + m.where[lang] + (th ? ' • รูปแบบความไวต่อยา: ' : ' Resistance: ') + RES_LABEL[m.res][lang] + '. ' + notes.join(' '),
      options
    };
  }

  function altitudeRisk(t) {
    if (t.elev < 2500) return null;
    if (t.prior === 'hape' || (t.fast && t.elev > 3400) || (t.prior === 'ams' && t.fast && t.elev > 2800)) return 'high';
    if (t.prior === 'ams' || (t.fast && t.elev >= 2750)) return 'moderate';
    return 'low';
  }

  // p.age undefined = adult. Child = under 18.
  function altitudeAdvice(risk, lang = 'en', p = {}) {
    if (!risk) return '';
    const th = lang === 'th';
    const slow = th ? 'ไต่ระดับอย่างค่อยเป็นค่อยไป (เมื่อสูงเกิน 3000 ม. ไม่ควรเพิ่มจุดนอนเกิน 500 ม./วัน และพักปรับตัวทุก 1000 ม.)'
      : 'Ascend gradually (above 3000 m, increase sleeping elevation ≤500 m/day with a rest day every 1000 m).';
    if (risk === 'low') return (th ? 'ความเสี่ยงต่ำ: ' : 'Low risk: ') + slow + (th ? ' ไม่จำเป็นต้องใช้ยาป้องกัน' : ' Pharmacologic prophylaxis is not required.');
    const head = risk === 'high' ? (th ? 'ความเสี่ยงสูง: ' : 'High risk: ') : (th ? 'ความเสี่ยงปานกลาง: ' : 'Moderate risk: ');
    const warn = [];
    if (p.pregnant) warn.push(th ? '⚠ ตั้งครรภ์: เลี่ยงการใช้ Acetazolamide โดยเฉพาะไตรมาสแรก ไม่ควรนอนที่ความสูงเกิน 3050 ม. และปรึกษาสูติแพทย์ก่อนขึ้นที่สูง' : '⚠ Pregnancy: avoid acetazolamide (especially 1st trimester), avoid sleeping above 3050 m, and get obstetric review before going to altitude.');
    if (p.renal) warn.push(th ? '⚠ ไตเสื่อมรุนแรง (CrCl <30): ห้าม/เลี่ยง Acetazolamide เนื่องจากเสี่ยงภาวะเลือดเป็นกรด (metabolic acidosis)' : '⚠ Severe renal impairment (CrCl <30): avoid acetazolamide due to metabolic acidosis risk.');
    if (warn.length) return head + slow + ' ' + warn.join(' ');
    if (p.age < 18) return head + slow + (th
      ? ' เด็ก: Acetazolamide 1.25 mg/kg ทุก 12 ชม. (ไม่เกิน 125 mg ต่อครั้ง) เริ่ม 1 วันก่อนขึ้น (CDC) ยาอื่นให้แพทย์เด็กกำหนดขนาด'
      : ' Child: acetazolamide 1.25 mg/kg every 12 h (max 125 mg per dose) from the day before ascent (CDC); other drugs need paediatric dosing.');
    return head + (risk === 'high'
      ? (th ? 'ควรปรับแผนขึ้นที่สูงให้ช้าลง ให้ Acetazolamide 125 mg วันละ 2 ครั้ง (น้ำหนัก >100 กก. ใช้ 250 mg) เริ่ม 1 วันก่อนขึ้น ต่อเนื่อง 2 วันแรกที่ความสูงเป้าหมาย (นานกว่านั้นหากยังขึ้นต่อ) พก Dexamethasone ไว้ใช้ฉุกเฉิน หากเคยเกิด HAPE ให้ Nifedipine ER 30 mg ทุก 12 ชม.'
            : 'Stage the ascent more slowly. Acetazolamide 125 mg twice daily (250 mg if >100 kg) from the day before ascent through the first 2 days at altitude, longer if still ascending. Carry dexamethasone for emergencies. If prior HAPE, add Nifedipine ER 30 mg every 12 h.')
      : (th ? 'Acetazolamide 125 mg วันละ 2 ครั้ง (น้ำหนัก >100 กก. ใช้ 250 mg) เริ่ม 1 วันก่อนขึ้นที่สูง ต่อเนื่อง 2 วันแรกที่ความสูงเป้าหมาย (นานกว่านั้นหากยังขึ้นต่อ) ร่วมกับไต่ระดับช้าๆ หากเคยแพ้ยาซัลฟาแบบ anaphylaxis หรือ Stevens-Johnson syndrome ใช้ Dexamethasone 2 mg ทุก 6 ชม. หรือ 4 mg ทุก 12 ชม. แทน'
            : 'Acetazolamide 125 mg twice daily (250 mg if >100 kg) from the day before ascent through the first 2 days at altitude, longer if still ascending. Ascend gradually. After sulfonamide anaphylaxis or Stevens-Johnson syndrome, use dexamethasone 2 mg q6h or 4 mg q12h instead.'));
  }

  // s.age undefined = adult; s.pregnant and s.renal come from the patient profile
  function td(s, lang = 'en') {
    const th = lang === 'th';
    const r = {
      alert: '',
      steps: [
        th ? 'ชดเชยน้ำและเกลือแร่: จิบสารละลายเกลือแร่ (ORS) หรือน้ำสะอาดหลังถ่ายเหลวทุกครั้ง และรับประทานอาหารอ่อนย่อยง่ายต่อเนื่อง'
           : 'Rehydrate: drink oral rehydration solution (ORS) or safe fluids after every loose stool, and continue bland food as tolerated.'
      ],
      seek: []
    };
    const invasive = s.blood || s.fever;
    const young = s.age < 12;
    const teen = s.age >= 12 && s.age < 18;
    const azithroOnly = s.asia || invasive || s.pregnant || s.sev === 'severe';
    const abx = young
      ? (th ? 'Azithromycin 10 mg/kg วันละครั้ง นาน 3 วัน (ไม่เกินขนาดผู้ใหญ่ 500 mg/วัน)' : 'Azithromycin 10 mg/kg once daily for 3 days (do not exceed the adult 500 mg daily dose)')
      : teen
      ? (th ? 'Azithromycin 500 mg วันละครั้ง นาน 3 วัน (ตรวจสอบขนาดตามน้ำหนัก)' : 'Azithromycin 500 mg daily for 3 days (check weight-based dose)')
        + (azithroOnly ? '' : (th ? ' หรือ Rifaximin 200 mg วันละ 3 ครั้ง นาน 3 วัน (เฉพาะถ่ายเหลวเป็นน้ำ)' : ', or rifaximin 200 mg three times daily for 3 days (watery stool only)'))
      : azithroOnly
      ? (th ? 'Azithromycin 1 g ครั้งเดียว (หรือ 500 mg วันละครั้ง นาน 3 วัน)' : 'Azithromycin 1 g single dose (or 500 mg daily for 3 days)')
      : (th ? 'Azithromycin 1 g ครั้งเดียว (แนะนำอันดับแรก) หรือ Ciprofloxacin 750 mg ครั้งเดียว หรือ Rifaximin 200 mg วันละ 3 ครั้ง นาน 3 วัน (เฉพาะถ่ายเหลวเป็นน้ำ)'
            : 'Azithromycin 1 g single dose (preferred), or ciprofloxacin 750 mg single dose, or rifaximin 200 mg three times daily for 3 days (watery stool only)');

    // lop = '' when no loperamide dose may be shown for this age
    let lop = '', noLop = '';
    if (young) {
      noLop = s.age < 2
        ? (th ? 'ห้ามใช้ Loperamide ในเด็กอายุ <2 ปี' : 'Loperamide is contraindicated under 2 years.')
        : s.age < 6
        ? (th ? 'โดยทั่วไปไม่ใช้ Loperamide ในเด็กอายุ <6 ปี' : 'Loperamide is rarely given under 6 years; do not self-treat with it.')
        : (th ? 'Loperamide ในเด็กอายุ 6–11 ปี ใช้ขนาดเด็กตามแพทย์สั่งเท่านั้น' : 'Loperamide at age 6–11: only at a paediatric dose set by a clinician.');
    } else {
      lop = (th
        ? 'Loperamide 4 mg ครั้งแรก ตามด้วย 2 mg หลังถ่ายเหลวแต่ละครั้ง (ซื้อใช้เองสูงสุด 8 mg/วัน; ภายใต้แพทย์ดูแลสูงสุด 16 mg/วัน และหยุดหากไม่ดีขึ้นใน 48 ชม.)'
        : 'loperamide 4 mg initially, then 2 mg after each loose stool (max 8 mg/day OTC, or 16 mg/day under medical supervision; stop if symptoms persist >48 h)')
        + (s.pregnant ? (th ? ' (ตั้งครรภ์: ปรึกษาแพทย์ก่อนใช้)' : ' (pregnancy: ask a clinician first)') : '');
    }
    const bss = !s.pregnant && !s.renal && !young && !teen;
    const bssText = th ? ' หรือ Bismuth subsalicylate (ห้ามใช้หากแพ้ Aspirin เป็นเกาต์ หรือใช้ยาต้านการแข็งตัวของเลือด Methotrexate หรือ Probenecid)'
      : ', or bismuth subsalicylate (not with aspirin allergy, gout, anticoagulants, methotrexate or probenecid)';

    if (s.sev === 'mild' && !invasive) {
      r.steps.push((th ? 'ไม่ต้องรับประทานยาปฏิชีวนะ ' : 'No antibiotic needed. ')
        + (lop ? (th ? 'พิจารณา ' : 'Optional: ') + lop + (bss ? bssText : '') + (th ? '' : '.') : noLop));
    } else if (s.sev === 'moderate' && !invasive) {
      r.steps.push((lop
        ? (th ? 'ใช้ ' + lop + ' (เดี่ยวๆ หรือควบคู่ยาปฏิชีวนะ) ' : 'Optional ' + lop + ' (alone or adjunctively). ')
        : noLop + ' ') + (th ? 'อาจเริ่มยาปฏิชีวนะพกติดตัวเพื่อลดระยะเวลาอาการ: ' : 'Standby antibiotic may be taken to shorten illness: ') + abx + (th ? '' : '.'));
    } else {
      r.steps.push((th ? 'เริ่มรับประทานยาปฏิชีวนะพกติดตัวทันที: ' : 'Start standby antibiotic promptly: ') + abx + (th ? '' : '.'));
      r.steps.push(invasive
        ? (th ? 'ห้ามใช้ Loperamide เมื่อมีถ่ายปนเลือดหรือไข้สูง' : 'Do NOT use loperamide with blood in stool or high fever.')
        : lop ? (th ? 'สามารถเสริม ' + lop + ' หลังเริ่มยาปฏิชีวนะเพื่อลดจำนวนครั้งของการถ่าย' : 'Once antibiotic is started, ' + lop + ' may be added to reduce stool frequency.')
        : noLop);
    }

    if (s.dehydr) r.seek.push(th ? 'มีภาวะขาดน้ำหรืออาเจียนจนดื่มน้ำไม่ได้' : 'signs of dehydration or persistent vomiting');
    if (s.persist) r.seek.push(th ? 'อาการไม่ดีขึ้นหลังได้ยาปฏิชีวนะครบ 72 ชม. หรือเรื้อรังเกิน 2 สัปดาห์' : 'no improvement 72 h after antibiotic, or lasting >2 weeks');
    if (s.blood && s.fever) r.seek.push(th ? 'ถ่ายเป็นมูกเลือดร่วมกับไข้สูง' : 'bloody diarrhea with high fever');
    if (s.pregnant && (s.sev !== 'mild' || invasive)) r.seek.push(th ? 'ตั้งครรภ์ร่วมกับอาการปานกลาง–รุนแรงหรือมีไข้/ถ่ายเป็นเลือด' : 'pregnant with moderate–severe or febrile/bloody illness');
    if (s.age < 2 || (young && invasive)) r.seek.push(th ? 'เด็กเล็ก หรือเด็กที่มีไข้/ถ่ายเป็นเลือด' : 'infant or toddler, or a child with fever or bloody stool');
    if (r.seek.length) r.alert = (th ? 'ควรพบแพทย์ทันที: ' : 'Seek medical care: ') + r.seek.join('; ') + (th ? '' : '.');
    return r;
  }

  // p = patient profile { age, pregnant, renal }
  function ams(s, lang = 'en', p = {}) {
    const th = lang === 'th';
    const r = { alert: [], steps: [] };
    const child = p.age < 18;
    const noAz = p.pregnant || p.renal;
    const special = child || noAz;
    const az = p.renal ? (th ? 'ห้าม/เลี่ยง Acetazolamide (CrCl <30)' : 'Avoid acetazolamide (CrCl <30).')
      : p.pregnant ? (th ? 'ตั้งครรภ์: อย่าใช้ Acetazolamide เอง ปรึกษาแพทย์ก่อน' : 'Pregnancy: do not self-treat with acetazolamide; get medical advice.')
      : child ? (th ? 'เด็ก: Acetazolamide 2.5 mg/kg ทุก 12 ชม. (ไม่เกิน 250 mg ต่อครั้ง)' : 'Child: acetazolamide 2.5 mg/kg every 12 h (max 250 mg per dose).')
      : (th ? 'Acetazolamide 250 mg วันละ 2 ครั้ง' : 'Acetazolamide 250 mg twice daily.');
    const dex = child && !noAz
      ? (th ? 'เด็ก: Dexamethasone 0.15 mg/kg ทุก 6 ชม. (ไม่เกิน 4 mg ต่อครั้ง)' : 'Child: dexamethasone 0.15 mg/kg every 6 h (max 4 mg per dose).')
      : noAz
      ? (th ? 'Dexamethasone: ให้แพทย์กำหนดขนาดสำหรับผู้เดินทางรายนี้โดยด่วน' : 'Dexamethasone: urgent clinician dosing for this traveler.')
      : (th ? 'Dexamethasone 4 mg ทุก 6 ชม.' : 'Dexamethasone 4 mg every 6 h.');
    if (s.ataxia) {
      r.alert.push((th ? 'สงสัย HACE (สมองบวมจากที่สูง): ลงสู่ที่ต่ำทันที อย่างน้อย 300–1000 ม. จนอาการดีขึ้น โดยมีผู้ดูแลร่วมทาง และให้ออกซิเจนหากมี '
        : 'Possible HACE (cerebral edema): DESCEND IMMEDIATELY (at least 300–1000 m, until symptoms resolve) with a companion. Supplemental oxygen if available. ')
        + (special ? dex : (th ? 'ให้ Dexamethasone 8 mg ทันที ตามด้วย 4 mg ทุก 6 ชม.' : 'Dexamethasone 8 mg now, then 4 mg every 6 h.')));
    }
    if (s.breath) {
      r.alert.push((th ? 'สงสัย HAPE (น้ำท่วมปอดจากที่สูง): ลงสู่ที่ต่ำทันที อย่างน้อย 1000 ม. หรือจนอาการหาย ให้ออกซิเจนหากมี งดออกแรงและรักษาร่างกายให้อบอุ่น '
        : 'Possible HAPE (pulmonary edema): DESCEND IMMEDIATELY (at least 1000 m or until symptoms resolve). Supplemental oxygen if available. Minimize exertion, keep warm. ')
        + (special ? (th ? 'Nifedipine: ต้องให้แพทย์เป็นผู้สั่งสำหรับผู้เดินทางรายนี้' : "Nifedipine only on a clinician's order for this traveler.")
          : (th ? 'หากลงที่ต่ำไม่ได้หรือล่าช้าและไม่มีออกซิเจน ให้ Nifedipine ER 30 mg ทุก 12 ชม.' : 'If descent is impossible or delayed and oxygen is unavailable: Nifedipine ER 30 mg every 12 h.')));
    }
    if (r.alert.length) return r;
    if (!s.headache) {
      r.steps.push(th
        ? 'เกณฑ์ Lake Louise สำหรับ AMS ต้องมีอาการปวดศีรษะ อย่างไรก็ตามหากมีอาการผิดปกติบนที่สูงควรหยุดไต่ระดับเพิ่ม (และลงสู่ที่ต่ำหากแย่ลง) พร้อมประเมินภาวะขาดน้ำ อ่อนเพลีย หรืออากาศหนาว'
        : 'Lake Louise AMS criteria require headache, though isolated symptoms at altitude still warrant halting ascent (and descending if worsening). Also check hydration, nutrition, and cold exposure.');
      return r;
    }
    const analgesic = noAz ? (th ? 'ให้ Paracetamol แก้ปวดศีรษะ (เลี่ยง Ibuprofen)' : 'Paracetamol for headache (avoid ibuprofen).')
      : child ? (th ? 'ให้ Paracetamol หรือ Ibuprofen ขนาดเด็กแก้ปวดศีรษะ' : 'Paracetamol or ibuprofen at paediatric doses for headache.')
      : (th ? 'ให้ Paracetamol หรือ Ibuprofen แก้ปวดศีรษะ' : 'Paracetamol or ibuprofen for headache.');
    if (s.worse) {
      r.steps.push((th ? 'อาการไม่ดีขึ้นหรือแย่ลง: ลงสู่ที่ต่ำ 300–1000 ม. จนกว่าอาการจะหาย ' : 'Not improving or worsening: descend 300–1000 m until symptoms resolve. ')
        + az + (s.sev === 'severe' ? ' ' + dex : ''));
    } else if (s.sev === 'mild') {
      r.steps.push((th ? 'Mild AMS (อาการแพ้ความสูงระดับน้อย): หยุดขึ้นที่สูงและพักที่ระดับความสูงเดิม ' : 'Mild AMS: stop ascending and rest at current altitude. ')
        + analgesic + ' ' + az + ' ' + (th ? 'เดินทางสูงขึ้นได้เมื่อหายสนิทเท่านั้น' : 'Ascend only once symptom-free.'));
    } else {
      r.steps.push((th ? 'Moderate–Severe AMS (อาการแพ้ความสูงปานกลาง–รุนแรง): หยุดขึ้นที่สูงทันที ' : 'Moderate–severe AMS: stop ascending. ')
        + az + ' ' + dex + ' ' + (th ? 'ลงสู่ที่ต่ำ 300–1000 ม. หากไม่ดีขึ้นภายใน 24 ชม.' : 'Descend 300–1000 m if not improving within 24 h.'));
    }
    r.steps.push(th ? 'ห้ามขึ้นไปนอนที่ระดับความสูงเพิ่มขึ้นเด็ดขาดขณะยังมีอาการ' : 'Never ascend to sleep higher while symptomatic.');
    return r;
  }

  const REFERENCES = [
    {
      key: 'th-vacc',
      cite: 'Infectious Disease Association of Thailand (IDAT). คำแนะนำการให้วัคซีนป้องกันโรคสำหรับผู้ใหญ่และผู้สูงอายุ ปี พ.ศ. 2569 (Recommended Adult and Elderly Immunization 2026).',
      url: 'https://idthai.org/Contents/Views/?d=!17!9!!1099!'
    },
    {
      key: 'th-ddc-rabies',
      cite: 'กรมควบคุมโรค กระทรวงสาธารณสุข. แนวทางเวชปฏิบัติโรคพิษสุนัขบ้าและคำถามที่พบบ่อย. พิมพ์ครั้งที่ 7, กรกฎาคม 2564 (Thai DDC rabies clinical practice guideline, 2021).',
      url: 'https://ddc.moph.go.th/uploads/publish/1478520231024042510.pdf'
    },
    {
      key: 'who-gho',
      cite: 'World Health Organization (WHO) Global Health Observatory (GHO) OData API: MALARIA_EST_INCIDENCE, WHS3_50 (Yellow fever), WHS3_42 (Japanese encephalitis), NTD_RAB2 (Rabies deaths), MENING_2 (Meningitis).',
      url: 'https://www.who.int/data/gho'
    },
    {
      key: 'who-ihr',
      cite: 'World Health Organization (WHO) & Saudi Ministry of Health. International Travel and Health — Country Yellow Fever & Hajj/Umrah Meningococcal Vaccination Requirements.',
      url: 'https://www.who.int/travel-advice'
    },
    {
      key: 'cdc-yb',
      cite: 'Centers for Disease Control and Prevention (CDC). CDC Yellow Book 2026: Health Information for International Travel. Oxford University Press.',
      url: 'https://wwwnc.cdc.gov/travel/page/yellowbook-home'
    },
    {
      key: 'cdc-country',
      cite: 'CDC Yellow Book 2026: Yellow Fever Vaccine and Malaria Prevention Information, by Country.',
      url: 'https://www.cdc.gov/yellow-book/hcp/preparing-international-travelers/yellow-fever-vaccine-and-malaria-prevention-information-by-country.html'
    },
    {
      key: 'cdc-dogs',
      cite: 'CDC. High-Risk Countries for Dog Rabies (15 April 2026).',
      url: 'https://www.cdc.gov/importation/dogs/high-risk-countries.html'
    },
    {
      key: 'cdc-je',
      cite: 'CDC Yellow Book 2026: Japanese Encephalitis (Table 4.7.1).',
      url: 'https://www.cdc.gov/yellow-book/hcp/travel-associated-infections-diseases/japanese-encephalitis.html'
    },
    {
      key: 'cdc-rabies',
      cite: "CDC Yellow Book 2026: Rabies.",
      url: 'https://www.cdc.gov/yellow-book/hcp/travel-associated-infections-diseases/rabies.html'
    },
    {
      key: 'cdc-mal',
      cite: "CDC Yellow Book 2026: Malaria.",
      url: 'https://www.cdc.gov/yellow-book/hcp/travel-associated-infections-diseases/malaria.html'
    },
    {
      key: 'cdc-td',
      cite: "CDC Yellow Book 2026: Travelers' Diarrhea.",
      url: 'https://www.cdc.gov/yellow-book/hcp/preparing-international-travelers/travelers-diarrhea.html'
    },
    {
      key: 'cdc-child',
      cite: "CDC Yellow Book 2026: Traveling Safely with Infants and Children.",
      url: 'https://www.cdc.gov/yellow-book/hcp/family-travel/traveling-safely-with-infants-and-children.html'
    },
    {
      key: 'cdc-alt',
      cite: "CDC Yellow Book 2026: High-Altitude Travel and Altitude Illness.",
      url: 'https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/high-altitude-travel-and-altitude-illness.html'
    },
    {
      key: 'idsa-td',
      cite: 'Riddle MS, Connor BA, Beeching NJ, et al. Guidelines for the prevention and treatment of travelers\' diarrhea: a graded expert panel report (ISTM). J Travel Med. 2017;24(suppl_1):S57-S74.',
      url: 'https://academic.oup.com/jtm/article/24/suppl_1/S57/3782742'
    },
    {
      key: 'wms-alt',
      cite: 'Luks AM, Beidleman BA, Freer L, et al. Wilderness Medical Society Clinical Practice Guidelines for the Prevention, Diagnosis, and Treatment of Acute Altitude Illness: 2024 Update. Wilderness Environ Med. 2024;35(1_suppl):2S-19S.',
      url: 'https://journals.sagepub.com/doi/10.1016/j.wem.2023.05.013'
    }
  ];

  const REF_GROUPS = [
    { id: 'local', en: 'Thai Travel Medicine & Immunization Guidance', th: 'แนวทางเวชศาสตร์การเดินทางและวัคซีนในประเทศไทย', keys: ['th-vacc', 'th-ddc-rabies'] },
    { id: 'intl', en: 'International Guidelines & Surveillance (WHO GHO / CDC / ISTM / WMS)', th: 'แนวทางเวชปฏิบัติและข้อมูลเฝ้าระวังสากล (WHO GHO / CDC / ISTM / WMS)', keys: ['who-gho', 'who-ihr', 'cdc-yb', 'cdc-country', 'cdc-dogs', 'cdc-je', 'cdc-rabies', 'cdc-mal', 'cdc-td', 'cdc-child', 'cdc-alt', 'idsa-td', 'wms-alt'] }
  ];

  const TEXT = {
    en: {
      isTh: false,
      title: 'Travel Med Guide',
      subtitle: 'Pre-travel vaccines, malaria prophylaxis & self-treatment guide',
      discLink: 'Decision support only — read clinical disclaimer',
      themeToLight: 'Switch to light mode',
      themeToDark: 'Switch to dark mode',
      keyBtn: 'Key',
      tabs: {
        trip: 'Risk Profiler & Malaria',
        td: "Traveler's Diarrhea",
        alt: 'Altitude Sickness'
      },
      tabShort: { trip: 'Risk & Malaria', td: 'Diarrhea', alt: 'Altitude' },
      clearCase: 'New Case',
      clearShort: 'Clear',
      clearCaseTip: 'Clear all inputs to start a new patient case',
      viewMap: 'Map',
      viewTable: 'Table',
      viewCards: 'Ranked Cards',
      destHeading: 'Destination & Itinerary',
      searchPh: 'Search 205 countries (EN / ไทย)...',
      allRegions: 'World',
      noMatch: 'No destination matches your search.',
      mapMiss: 'Click any country polygon or island marker to select a destination.',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      zoomReset: 'Reset map view',
      legendClimate: 'Climate & Epidemiologic Belts (Highlighted on Selection)',
      mapLayerLabel: 'Map layer:',
      mapLayers: {
        climate: 'Region & Climate',
        yf: 'Yellow Fever',
        malaria: 'Malaria',
        je: 'Japanese Encephalitis',
        typhoid: 'Typhoid',
        rabies: 'Rabies',
        meningo: 'Meningococcal',
        hepa: 'Hepatitis A'
      },
      prevTiers: {
        high: 'High / Widespread endemicity',
        mod: 'Moderate / Focal or seasonal',
        low: 'Low / Very focal (or IHR transit)',
        none: 'None / Free'
      },
      showOnMap: 'Map',
      selectDestPh: '— Select destination —',
      pickCountryPrompt: 'Click a country on the map or choose from the Destination menu above to generate vaccine, malaria, and altitude guidance.',
      fields: {
        country: 'Destination',
        days: 'Length of stay (days)',
        depart: 'Days until departure',
        setting: 'Setting',
        urban: 'Urban',
        urbanTip: 'Urban / resort only',
        rural: 'Rural',
        ruralTip: 'Rural / outside cities',
        season: 'Season',
        dry: 'Dry',
        dryTip: 'Dry season',
        rainy: 'Rainy',
        rainyTip: 'Rainy / monsoon season',
        elev: 'Highest sleeping elevation (m)',
        prior: 'Prior altitude illness',
        priorNone: 'None',
        priorAms: 'AMS',
        priorHape: 'HAPE / HACE',
        age: 'Traveler age (years)'
      },
      actTitle: 'Activities & Exposure',
      acts: {
        animals: 'Animal contact, caving, cycling/running',
        outdoor: 'Camping, trekking, farms, rice fields',
        remote: 'Remote (>24 h from medical care)',
        pilgrim: 'Hajj / Umrah pilgrimage or mass gathering',
        fast: 'Rapid ascent (≥2750 m day 1, or >500 m/day >3000 m)'
      },
      medTitle: 'Traveler Medical Factors',
      meds: {
        pregnant: 'Pregnant',
        immuno: 'Immunocompromised',
        psych: 'Depression, anxiety, or psychosis history',
        seizure: 'Seizure disorder',
        cardiac: 'Cardiac conduction abnormality',
        renal: 'Severe renal impairment (CrCl <30)'
      },
      vxHeading: 'Vaccine Recommendations',
      levels: {
        required: 'Required (IHR)',
        recommended: 'Recommended',
        consider: 'Consider',
        'not needed': 'Not Needed',
        underage: 'Not for This Age'
      },
      destVals: { transit: 'Certificate if from YF area', rural: 'rural', all: 'all areas', none: 'None', hajj: 'Hajj', belt: 'Belt', xdr: 'XDR (High)', high: 'High', mod: 'Moderate', low: 'Low' },
      assumed: 'Not entered, so these defaults are used:',
      assumedNames: { days: 'stay 14 days', depart: 'departure in 21 days', age: 'age 30 (adult)' },
      profileLabel: 'Patient profile applied:',
      profileAge: 'age',
      profileNoAge: 'age not entered (adult doses)',
      profileHint: 'Change it on the Risk Profiler tab.',
      malHeading: 'Malaria Chemoprophylaxis Selector',
      malBadges: { first: 'First Choice', option: 'Alternative', avoid: 'Contraindicated ⊘' },
      malBiteNote: 'Mosquito bite prevention applies to all travelers: 20–30% DEET or 20% picaridin repellent + permethrin-treated gear/nets. Any fever during or within 3 months after travel requires urgent malaria testing.',
      malCols: { drug: 'Regimen', status: 'Suitability', dose: 'Dose', timing: 'Start / Post-Travel', notes: 'Clinical Notes' },
      destCols: { dest: 'Destination', region: 'Region', yf: 'Yellow Fever', malaria: 'Malaria Zone', menJe: 'MenACWY / JE', typhoid: 'Typhoid' },
      regions: {
        sea: 'SE Asia', ea: 'East Asia', sa: 'South Asia', mena: 'MENA',
        af: 'Sub-Saharan Africa', eu: 'Europe', am: 'Americas', oc: 'Oceania'
      },
      altHeading: 'High-Altitude Prevention',
      altEnterNote: 'Set sleeping elevation ≥2500 m above to calculate Wilderness Medical Society prophylaxis tier.',
      altRiskTag: { low: 'Low Risk', moderate: 'Moderate Risk', high: 'High Risk' },
      tdHeading: "Traveler's Diarrhea Self-Treatment Toolkit",
      tdSub: 'ISTM and CDC graded self-treatment, adjusted for age, pregnancy and renal impairment',
      tdSev: 'Symptom severity',
      tdSevOpts: {
        mild: 'Mild — tolerable, does not stop planned activities',
        moderate: 'Moderate — distressing, interferes with plans',
        severe: 'Severe — incapacitating or completely prevents activities'
      },
      tdReg: 'Travel region',
      tdRegAsia: 'South / Southeast Asia (high fluoroquinolone resistance)',
      tdRegOther: 'Other regions',
      tdFlags: 'Clinical red flags & modifiers',
      tdFlagLabels: {
        blood: 'Visible blood in stool (dysentery)',
        fever: 'Fever ≥38.5 °C (101.3 °F)',
        dehydr: 'Signs of dehydration (minimal urine, orthostatic dizziness, persistent vomiting)',
        persist: 'No improvement 72 h after starting antibiotic, or diarrhea >14 days',
        pregnant: 'Pregnant'
      },
      amsHeading: 'Acute Altitude Illness Self-Treatment Toolkit',
      amsSub: 'Wilderness Medical Society (WMS 2024) & Lake Louise 2018 bedside assessment (>2500 m)',
      amsDanger: 'Life-threatening danger signs (HACE / HAPE)',
      amsAtaxia: 'Confusion, drowsiness, altered mental status, or heel-to-toe truncal ataxia',
      amsBreath: 'Dyspnea at rest, wet cough, rales, or pink/frothy sputum',
      amsSymp: 'Acute Mountain Sickness (AMS) symptoms',
      amsHeadache: 'Headache (started after recent gain in altitude)',
      amsSevLabel: 'Severity of headache, GI nausea/anorexia, fatigue, dizziness',
      amsSevMild: 'Mild — symptoms present but can continue light activity',
      amsSevSevere: 'Moderate–severe — symptoms limit normal activity',
      amsWorse: 'Not improving after 24 h at same altitude, or worsening',
      actionHeading: 'Recommended Action Plan',
      changelogTitle: 'Update Changelog',
      changelogSub: 'Version history and clinical updates',
      latest: 'Latest',
      newFeatures: 'New Features',
      bugFixes: 'Fixes',
      detailClose: 'Close',
      legendTitle: 'Key to Symbols & Colours',
      legendSub: 'Every badge and colour carries one clinical meaning across the app',
      legendStatus: 'Recommendation & Safety Tiers',
      legendRows: {
        req: 'Mandatory entry certificate (IHR / Hajj) or immediate life-saving descent / emergency care',
        rec: 'Guideline-recommended vaccine or first-choice chemoprophylaxis for this itinerary',
        con: 'Itinerary-dependent option, alternative regimen, or clinical precaution',
        off: 'Low exposure risk — routine precautions only, vaccine/drug not needed',
        avoid: 'Contraindicated (⊘) due to patient medical factor or regional resistance, or below the minimum age'
      },
      legendRegions: 'Destination Region Chips (Click to Zoom Map)',
      discTitle: 'Clinical Disclaimer',
      discPoints: [
        'For clinical decision support and pre-travel education only — does not replace an individualized consultation with a licensed travel medicine practitioner.',
        'Adult regimens are shown unless a child’s age is entered; verify every paediatric dose against weight and product label, and use age-specific vaccine schedules.',
        'Country Yellow Fever / Hajj certificate rules, sub-national malaria zones, and antimicrobial resistance shift — verify live CDC Yellow Book / WHO updates before prescribing.',
        'Primaquine and Tafenoquine require quantitative G6PD testing and are intentionally omitted from empiric selection.'
      ],
      refTitle: 'Primary Clinical References',
      refUsedFor: 'Scope',
      refUsed: {
        'th-vacc': 'Thai adult and traveler vaccine advice: rabies, JE, typhoid, hepatitis A, MenACWY, yellow fever',
        'cdc-country': 'Yellow fever recommendations, certificate rules, malaria areas and drug resistance',
        'cdc-dogs': 'Countries at high risk of dog rabies',
        'cdc-je': 'Countries with Japanese encephalitis risk',
        'th-ddc-rabies': 'Rabies boosters after previous vaccination, immunocompromise and pregnancy',
        'cdc-rabies': 'Rabies pre-exposure series, 3-year limit and post-exposure treatment',
        'cdc-mal': 'Paediatric malaria prophylaxis doses',
        'cdc-td': 'Antibiotic doses, bismuth subsalicylate and loperamide cautions',
        'cdc-child': 'Paediatric azithromycin dose and loperamide age limit',
        'cdc-alt': 'Acetazolamide, dexamethasone and nifedipine doses; altitude risk and pregnancy advice',
        'who-gho': 'Verified country-level WHO surveillance rates & reported cases (malaria incidence/1,000 at risk, YF, JE, rabies deaths, meningitis)',
        'who-ihr': 'Country Yellow Fever entry certificates & Saudi Hajj/Umrah MenACWY mandates',
        'cdc-yb': '205-destination endemic profiles (82 curated sub-national overrides), XDR typhoid, meningitis belt & regional malaria resistance',
        'idsa-td': 'Severity-based ORS, loperamide, and standby azithromycin/rifaximin/fluoroquinolone selection',
        'wms-alt': 'Altitude risk stratification and acetazolamide, dexamethasone, and nifedipine dosing'
      }
    },
    th: {
      isTh: true,
      title: 'Travel Med Guide',
      subtitle: 'คู่มือวัคซีน ยาป้องกันมาลาเรีย และการดูแลตนเองก่อนเดินทาง',
      discLink: 'เครื่องมือช่วยตัดสินใจเท่านั้น — อ่านข้อจำกัดความรับผิดชอบ',
      themeToLight: 'เปลี่ยนเป็นโหมดสว่าง',
      themeToDark: 'เปลี่ยนเป็นโหมดมืด',
      keyBtn: 'คำอธิบายสัญลักษณ์',
      tabs: {
        trip: 'ประเมินความเสี่ยง & มาลาเรีย',
        td: 'อุจจาระร่วงในนักเดินทาง',
        alt: 'อาการแพ้ความสูง'
      },
      tabShort: { trip: 'วัคซีน/มาลาเรีย', td: 'ท้องเสีย', alt: 'ความสูง' },
      clearCase: 'ล้างข้อมูล / เคสใหม่',
      clearShort: 'ล้างข้อมูล',
      clearCaseTip: 'ล้างข้อมูลทั้งหมดเพื่อเริ่มประเมินผู้เดินทางรายใหม่',
      viewMap: 'แผนที่',
      viewTable: 'ตาราง',
      viewCards: 'การ์ดจัดลำดับ',
      destHeading: 'จุดหมายและแผนการเดินทาง',
      searchPh: 'ค้นหา 205 ประเทศ (EN / ไทย)...',
      allRegions: 'ทั่วโลก',
      noMatch: 'ไม่พบประเทศที่ตรงกับคำค้นหา',
      mapMiss: 'คลิกขอบเขตประเทศหรือหมุดเกาะเพื่อเลือกจุดหมาย',
      zoomIn: 'ซูมเข้า',
      zoomOut: 'ซูมออก',
      zoomReset: 'รีเซ็ตมุมมองแผนที่',
      legendClimate: 'แถบภูมิอากาศและระบาดวิทยา (ไฮไลต์เมื่อคลิกประเทศ)',
      mapLayerLabel: 'แสดงความชุกโรค:',
      mapLayers: {
        climate: 'ภูมิภาค & ภูมิอากาศ',
        yf: 'Yellow Fever',
        malaria: 'Malaria',
        je: 'JE',
        typhoid: 'Typhoid',
        rabies: 'Rabies',
        meningo: 'Meningococcal',
        hepa: 'Hepatitis A'
      },
      prevTiers: {
        high: 'ความชุกสูง / แพร่กระจายกว้าง',
        mod: 'ปานกลาง / เฉพาะพื้นที่หรือตามฤดู',
        low: 'ความชุกต่ำ / เฉพาะจุด (หรือตรวจผ่านแดน)',
        none: 'ไม่มีการแพร่เชื้อ / ปลอดโรค'
      },
      showOnMap: 'ดูแผนที่',
      selectDestPh: '— เลือกประเทศจุดหมาย —',
      pickCountryPrompt: 'คลิกเลือกประเทศบนแผนที่หรือจากเมนูประเทศด้านบนเพื่อดูคำแนะนำวัคซีน ยาป้องกันมาลาเรีย และความสูง',
      fields: {
        country: 'ประเทศจุดหมาย',
        days: 'ระยะเวลาพำนัก (วัน)',
        depart: 'จำนวนวันก่อนออกเดินทาง',
        setting: 'ลักษณะพื้นที่',
        urban: 'ในเมือง',
        urbanTip: 'เฉพาะในเมือง / รีสอร์ต',
        rural: 'ชนบท',
        ruralTip: 'ออกชนบท / นอกเขตเมือง',
        season: 'ฤดูกาล',
        dry: 'ฤดูแล้ง',
        dryTip: 'ฤดูแล้ง',
        rainy: 'ฤดูฝน',
        rainyTip: 'ฤดูฝน / ฤดูมรสุม',
        elev: 'ระดับความสูงจุดนอนสูงสุด (เมตร)',
        prior: 'ประวัติป่วยจากความสูงเดิม',
        priorNone: 'ไม่เคย',
        priorAms: 'เคยเป็น AMS',
        priorHape: 'เคยเป็น HAPE / HACE',
        age: 'อายุผู้เดินทาง (ปี)'
      },
      actTitle: 'กิจกรรมและความเสี่ยงสัมผัส',
      acts: {
        animals: 'สัมผัสสัตว์ สำรวจถ้ำ ปั่นจักรยาน/วิ่งกลางแจ้ง',
        outdoor: 'ตั้งแคมป์ เดินป่า ฟาร์ม หรือทุ่งนา',
        remote: 'พื้นที่ห่างไกล (>24 ชม. จากสถานพยาบาล)',
        pilgrim: 'ประกอบพิธีฮัจญ์ / อุมเราะห์ หรือร่วมงานชุมนุมขนาดใหญ่',
        fast: 'ขึ้นที่สูงเร็ว (บิน/ขับรถสู่ ≥2750 ม. ในวันแรก หรือเพิ่ม >500 ม./วัน เมื่อเกิน 3000 ม.)'
      },
      medTitle: 'ปัจจัยทางการแพทย์ของผู้เดินทาง',
      meds: {
        pregnant: 'ตั้งครรภ์',
        immuno: 'ภูมิคุ้มกันบกพร่อง',
        psych: 'ประวัติโรคซึมเศร้า วิตกกังวล หรือโรคทางจิตเวช',
        seizure: 'โรคลมชัก',
        cardiac: 'การนำไฟฟ้าหัวใจผิดปกติ (Conduction abnormality)',
        renal: 'ไตเสื่อมรุนแรง (CrCl <30 mL/min)'
      },
      vxHeading: 'คำแนะนำวัคซีนก่อนเดินทาง',
      levels: {
        required: 'บังคับใช้ใบรับรอง',
        recommended: 'แนะนำให้ฉีด',
        consider: 'พิจารณาตามความเสี่ยง',
        'not needed': 'ไม่จำเป็น',
        underage: 'ยังไม่ถึงเกณฑ์อายุ'
      },
      destVals: { transit: 'ใช้ใบรับรองหากมาจากเขต YF', rural: 'ชนบท', all: 'ทุกพื้นที่', none: 'ไม่มี', hajj: 'ฮัจญ์', belt: 'แถบระบาด', xdr: 'สูง (XDR)', high: 'สูง', mod: 'ปานกลาง', low: 'ต่ำ' },
      assumed: 'ยังไม่ได้กรอก จึงใช้ค่าเริ่มต้น:',
      assumedNames: { days: 'พำนัก 14 วัน', depart: 'เดินทางในอีก 21 วัน', age: 'อายุ 30 ปี (ผู้ใหญ่)' },
      profileLabel: 'ใช้ข้อมูลผู้เดินทาง:',
      profileAge: 'อายุ',
      profileNoAge: 'ไม่ได้กรอกอายุ (ขนาดผู้ใหญ่)',
      profileHint: 'แก้ไขได้ที่แท็บประเมินความเสี่ยง',
      malHeading: 'ตัวเลือกยาป้องกันมาลาเรีย (Malaria Prophylaxis)',
      malBadges: { first: 'แนะนำอันดับแรก', option: 'ทางเลือก', avoid: 'ห้ามใช้ ⊘' },
      malBiteNote: 'ผู้เดินทางทุกคนควรป้องกันยุงกัดควบคู่กันเสมอ: ทาสารกันยุง 20–30% DEET หรือ 20% picaridin และนอนกางมุ้งชุบ permethrin หากมีไข้ระหว่างเดินทางหรือภายใน 3 เดือนหลังกลับต้องตรวจหาเชื้อมาลาเรียทันที',
      malCols: { drug: 'ตัวยา (Regimen)', status: 'ความเหมาะสม', dose: 'ขนาดยา', timing: 'เริ่มยา / หลังออกพื้นที่', notes: 'ข้อสังเกตทางคลินิก' },
      destCols: { dest: 'จุดหมาย', region: 'ภูมิภาค', yf: 'Yellow Fever', malaria: 'โซนมาลาเรีย', menJe: 'MenACWY / JE', typhoid: 'Typhoid' },
      regions: {
        sea: 'อาเซียน', ea: 'เอเชียตะวันออก', sa: 'เอเชียใต้', mena: 'ตะวันออกกลาง/แอฟริกาเหนือ',
        af: 'แอฟริกาใต้สะฮารา', eu: 'ยุโรป', am: 'อเมริกา/แคริบเบียน', oc: 'โอเชียเนีย'
      },
      altHeading: 'การป้องกันอาการแพ้ความสูง',
      altEnterNote: 'กรอกระดับความสูงจุดนอน ≥2500 ม. ด้านบนเพื่อประเมินระดับความเสี่ยงตามแนวทาง WMS',
      altRiskTag: { low: 'ความเสี่ยงต่ำ', moderate: 'ความเสี่ยงปานกลาง', high: 'ความเสี่ยงสูง' },
      tdHeading: "ชุดแนวทางดูแลตนเอง: Traveler's Diarrhea (โรคอุจจาระร่วงในนักเดินทาง)",
      tdSub: 'อัลกอริทึมดูแลตนเองตามระดับความรุนแรง ISTM และ CDC ปรับตามอายุ การตั้งครรภ์ และการทำงานของไต',
      tdSev: 'ระดับความรุนแรงของอาการ',
      tdSevOpts: {
        mild: 'น้อย (Mild) — พอทนได้ ไม่กระทบแผนการเดินทาง',
        moderate: 'ปานกลาง (Moderate) — รบกวนการใช้ชีวิตหรือกระทบแผนที่วางไว้',
        severe: 'รุนแรง (Severe) — อ่อนเพลียมากจนทำกิจกรรมตามแผนไม่ได้เลย'
      },
      tdReg: 'ภูมิภาคที่กำลังเดินทาง',
      tdRegAsia: 'เอเชียใต้ / เอเชียตะวันออกเฉียงใต้ (เชื้อดื้อยากลุ่ม Fluoroquinolone สูง)',
      tdRegOther: 'ภูมิภาคอื่นๆ',
      tdFlags: 'สัญญาณอันตรายและปัจจัยร่วม',
      tdFlagLabels: {
        blood: 'ถ่ายมีเลือดปน (Dysentery)',
        fever: 'มีไข้สูง ≥38.5 °C',
        dehydr: 'มีอาการขาดน้ำ (ปัสสาวะออกน้อย หน้ามืดเวลาลุก อาเจียนตลอดจนจิบน้ำไม่ได้)',
        persist: 'อาการไม่ดีขึ้นหลังเริ่มยาปฏิชีวนะครบ 72 ชม. หรือท้องเสียเกิน 14 วัน',
        pregnant: 'ตั้งครรภ์'
      },
      amsHeading: 'ชุดแนวทางประเมินตนเอง: Acute Altitude Illness (โรคจากพื้นที่สูง)',
      amsSub: 'การประเมินข้างเตียงตามแนวทาง WMS 2024 และเกณฑ์ Lake Louise 2018 (เมื่ออยู่สูง >2500 ม.)',
      amsDanger: 'สัญญาณอันตรายฉุกเฉินถึงชีวิต (HACE / HAPE)',
      amsAtaxia: 'สับสน ซึมลง พฤติกรรมเปลี่ยน หรือเดินต่อส้นเท้าเป็นเส้นตรงไม่ได้ (Ataxia)',
      amsBreath: 'หอบเหนื่อยแม้ขณะพัก ไอมีเสมหะ หรือเสมหะเป็นฟองสีชมพู',
      amsSymp: 'อาการของ Acute Mountain Sickness (AMS)',
      amsHeadache: 'ปวดศีรษะ (เริ่มเป็นหลังขึ้นสู่พื้นที่สูง)',
      amsSevLabel: 'ความรุนแรงของปวดศีรษะ คลื่นไส้/เบื่ออาหาร อ่อนเพลีย มึนงง',
      amsSevMild: 'น้อย (Mild) — มีอาการแต่ยังทำกิจกรรมเบาๆ ได้',
      amsSevSevere: 'ปานกลาง–รุนแรง (Moderate–severe) — อาการจำกัดกิจกรรมปกติ',
      amsWorse: 'พักที่ความสูงเดิมครบ 24 ชม. แล้วไม่ดีขึ้น หรืออาการแย่ลง',
      actionHeading: 'แผนการปฏิบัติตัวที่แนะนำ',
      changelogTitle: 'ประวัติการอัปเดต',
      changelogSub: 'ประวัติเวอร์ชันและการปรับปรุงเนื้อหาทางคลินิก',
      latest: 'ล่าสุด',
      newFeatures: 'ฟีเจอร์ใหม่',
      bugFixes: 'การแก้ไข',
      detailClose: 'ปิด',
      legendTitle: 'คำอธิบายสัญลักษณ์และสี',
      legendSub: 'แต่ละสีและป้ายกำกับมีความหมายทางคลินิกเดียวตรงกันทั้งแอป',
      legendStatus: 'ระดับคำแนะนำและความปลอดภัย',
      legendRows: {
        req: 'บังคับใช้ใบรับรองเข้าประเทศ (IHR / ฮัจญ์) หรือสัญญาณฉุกเฉินต้องลงสู่ที่ต่ำ/พบแพทย์ทันที',
        rec: 'วัคซีนที่แนะนำตามแนวทาง หรือยาป้องกันมาลาเรียตัวเลือกอันดับแรกสำหรับทริปนี้',
        con: 'พิจารณาตามความเสี่ยงเฉพาะราย ยาทางเลือก หรือมีข้อควรระวังทางคลินิก',
        off: 'ความเสี่ยงต่ำ — ใช้มาตรการป้องกันทั่วไป ไม่จำเป็นต้องฉีดวัคซีนหรือกินยา',
        avoid: 'ห้ามใช้ (⊘) เนื่องจากข้อห้ามใช้ประจำตัวผู้เดินทาง เชื้อดื้อยาในพื้นที่ หรือยังไม่ถึงเกณฑ์อายุ'
      },
      legendRegions: 'ป้ายภูมิภาคของจุดหมาย (คลิกเพื่อซูมแผนที่)',
      discTitle: 'ข้อจำกัดความรับผิดชอบทางคลินิก',
      discPoints: [
        'ใช้เพื่อสนับสนุนการตัดสินใจทางคลินิกและให้ความรู้ก่อนเดินทางเท่านั้น ไม่สามารถทดแทนการปรึกษาแพทย์เวชศาสตร์การเดินทางรายบุคคลได้',
        'แสดงขนาดยาผู้ใหญ่เว้นแต่กรอกอายุเด็ก ต้องตรวจสอบขนาดยาเด็กกับน้ำหนักและฉลากยาทุกครั้ง และใช้ตารางวัคซีนตามช่วงอายุ',
        'ข้อกำหนดใบรับรอง Yellow Fever / ฮัจญ์ พื้นที่เสี่ยงมาลาเรียย่อย และเชื้อดื้อยาเปลี่ยนแปลงได้เสมอ โปรดตรวจสอบ CDC Yellow Book / WHO ล่าสุดก่อนสั่งใช้ยา',
        'ไม่ได้รวมยา Primaquine และ Tafenoquine ในตัวเลือกเบื้องต้นเนื่องจากต้องตรวจระดับเอนไซม์ G6PD แบบปริมาณก่อนใช้เสมอ'
      ],
      refTitle: 'เอกสารอ้างอิงทางคลินิกหลัก',
      refUsedFor: 'ขอบเขตที่ใช้อ้างอิง',
      refUsed: {
        'th-vacc': 'คำแนะนำวัคซีนผู้ใหญ่และผู้เดินทางของไทย: Rabies, JE, Typhoid, Hepatitis A, MenACWY, Yellow fever',
        'cdc-country': 'คำแนะนำไข้เหลือง ข้อกำหนดใบรับรอง พื้นที่มาลาเรีย และเชื้อดื้อยา',
        'cdc-dogs': 'ประเทศความเสี่ยงสูงโรคพิษสุนัขบ้าในสุนัข',
        'cdc-je': 'ประเทศที่มีความเสี่ยง Japanese encephalitis',
        'th-ddc-rabies': 'การฉีดกระตุ้นในผู้เคยได้รับวัคซีน ภูมิคุ้มกันบกพร่อง และหญิงตั้งครรภ์',
        'cdc-rabies': 'ชุดวัคซีนก่อนสัมผัส เกณฑ์ 3 ปี และการรักษาหลังสัมผัส',
        'cdc-mal': 'ขนาดยาป้องกันมาลาเรียในเด็ก',
        'cdc-td': 'ขนาดยาปฏิชีวนะ และข้อควรระวัง Bismuth subsalicylate และ Loperamide',
        'cdc-child': 'ขนาด Azithromycin ในเด็กและเกณฑ์อายุ Loperamide',
        'cdc-alt': 'ขนาด Acetazolamide, Dexamethasone, Nifedipine ความเสี่ยงพื้นที่สูงและคำแนะนำในครรภ์',
        'who-gho': 'อัตราอุบัติการณ์และจำนวนผู้ป่วยยืนยันรายประเทศจากฐานข้อมูล WHO GHO (มาลาเรีย/1,000 ประชากรเสี่ยง, ไข้เหลือง, JE, พิษสุนัขบ้า, เยื่อหุ้มสมองอักเสบ)',
        'who-ihr': 'กฎใบรับรองไข้เหลืองเข้าประเทศ และข้อบังคับวัคซีน MenACWY สำหรับพิธีฮัจญ์/อุมเราะห์',
        'cdc-yb': 'ข้อมูลประจำถิ่น 205 จุดหมาย (คัดกรองรายพื้นที่ 82 ประเทศ) เชื้อไทฟอยด์ดื้อยา XDR แถบเยื่อหุ้มสมองอักเสบ และมาลาเรียดื้อยา',
        'idsa-td': 'การให้ ORS, Loperamide และยาปฏิชีวนะพกติดตัวตามความรุนแรงของอุจจาระร่วง',
        'wms-alt': 'การจัดระดับความเสี่ยงพื้นที่สูงและขนาดยา Acetazolamide, Dexamethasone, Nifedipine'
      }
    }
  };

  window.TRAVEL_DATA = {
    APP_VERSION: CHANGELOG[0].version,
    CHANGELOG,
    CHANGELOG_TH,
    COUNTRIES,
    CLIMATE_ZONES,
    REGION_VIEWBOX,
    REFERENCES,
    REF_GROUPS,
    TEXT,
    proj,
    nearestCountry,
    diseasePrevalence,
    vaccines,
    malaria,
    altitudeRisk,
    altitudeAdvice,
    td,
    ams
  };
})();
