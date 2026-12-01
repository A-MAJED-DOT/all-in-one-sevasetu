
/* =========================================================
   SEVASETU - COMPLETE JAVASCRIPT
   HTML5 + CSS3 + Vanilla JavaScript
   Search | Filters | Services | Load More | Navigation
========================================================= */


/* =========================================================
   1. SERVICE DATABASE
========================================================= */

const SERVICES = [

  // ================= GOVERNMENT SERVICES =================

  {
    name: "Aadhaar",
    description: "UIDAI Aadhaar enrolment, updates, download and related services.",
    category: "Government", type: "Government",
    url: "https://uidai.gov.in/",
    keywords: "aadhaar uidai identity card update download enrolment"
  },
  {
    name: "DigiLocker",
    description: "Access and store your official digital documents.",
    category: "Government", type: "Government",
    url: "https://www.digilocker.gov.in/",
    keywords: "digilocker documents certificate marksheet"
  },
  {
    name: "UMANG",
    description: "Access multiple central and state government services.",
    category: "Government", type: "Government",
    url: "https://web.umang.gov.in/",
    keywords: "umang government services mobile app"
  },
  {
    name: "MyGov India",
    description: "Participate in government discussions, polls and initiatives.",
    category: "Government", type: "Government",
    url: "https://www.mygov.in/",
    keywords: "mygov india citizen participation"
  },
  {
    name: "National Portal of India",
    description: "Find information and services from the Government of India.",
    category: "Government", type: "Government",
    url: "https://www.india.gov.in/",
    keywords: "india government national portal"
  },
  {
    name: "PAN Card Services",
    description: "Access PAN-related information and services through the Income Tax Department.",
    category: "Government", type: "Government",
    url: "https://www.incometax.gov.in/",
    keywords: "pan card permanent account number income tax pan services"
  },
  {
    name: "Passport Seva",
    description: "Passport application, appointment and tracking services.",
    category: "Government", type: "Government",
    url: "https://www.passportindia.gov.in/",
    keywords: "passport seva apply renewal appointment"
  },
  {
    name: "Voters' Services Portal",
    description: "Voter registration, electoral search and voter card services.",
    category: "Government", type: "Government",
    url: "https://voters.eci.gov.in/",
    keywords: "voter id election card registration"
  },
  {
    name: "Parivahan",
    description: "Driving licence, vehicle registration and transport services.",
    category: "Government", type: "Government",
    url: "https://parivahan.gov.in/",
    keywords: "parivahan driving licence vehicle rto"
  },
  {
    name: "mParivahan",
    description: "Access digital driving licence and vehicle documents.",
    category: "Government", type: "Government",
    url: "https://parivahan.gov.in/",
    keywords: "mparivahan vehicle rc driving licence"
  },
  {
    name: "EPFO",
    description: "Provident fund, passbook, claim and pension services.",
    category: "Government", type: "Government",
    url: "https://www.epfindia.gov.in/",
    keywords: "epfo pf provident fund uan pension"
  },
  {
    name: "ESIC",
    description: "Employee State Insurance services and benefits.",
    category: "Government", type: "Government",
    url: "https://www.esic.gov.in/",
    keywords: "esic esi employee insurance"
  },
  {
    name: "PM Kisan",
    description: "Farmer registration, beneficiary status and instalment information.",
    category: "Agriculture", type: "Government",
    url: "https://pmkisan.gov.in/",
    keywords: "pm kisan farmer samman nidhi प्रधानमंत्री किसान किसान शेतकरी"
  },
  {
    name: "e-Shram Registration",
    description: "National registration portal for eligible unorganised workers.",
    category: "Government", type: "Government",
    url: "https://eshram.gov.in/",
    keywords: "e shram labour card shramik card unorganised worker registration ई श्रम कामगार"
  },
  {
    name: "Maharashtra Bandhkam Kamgar",
    description: "Construction worker registration, renewal and welfare board services.",
    category: "Government", type: "Government",
    url: "https://mahabocw.in/",
    keywords: "bandhkam kamgar bandhkam card construction worker labour card mahabocw बांधकाम कामगार बांधकाम कार्ड"
  },
  {
    name: "Bandhkam Kamgar Welfare Schemes",
    description: "Welfare benefits and schemes for registered construction workers.",
    category: "Government", type: "Government",
    url: "https://mahabocw.in/",
    keywords: "bandhkam kamgar yojana benefits welfare scheme construction worker scholarship बांधकाम कामगार योजना"
  },
  {
    name: "Construction Worker Registration",
    description: "Apply for registration through Maharashtra Building and Other Construction Workers Welfare Board.",
    category: "Government", type: "Government",
    url: "https://mahabocw.in/",
    keywords: "construction worker registration बांधकाम कामगार नोंदणी"
  },
  {
    name: "Maharashtra Labour Department",
    description: "Official Maharashtra labour department information and services.",
    category: "Government", type: "Government",
    url: "https://mahakamgar.maharashtra.gov.in/",
    keywords: "maharashtra labour kamgar department worker services महाराष्ट्र कामगार विभाग"
  },
  {
    name: "GST Portal",
    description: "GST registration, returns, payments and taxpayer services.",
    category: "Government", type: "Government",
    url: "https://www.gst.gov.in/",
    keywords: "gst tax registration return"
  },
  {
    name: "National Food Security Portal",
    description: "Information about food security and ration-related services.",
    category: "Government", type: "Government",
    url: "https://nfsa.gov.in/",
    keywords: "ration card food security nfsa"
  },
  {
    name: "India Post",
    description: "Postal services, tracking and post office information.",
    category: "Government", type: "Government",
    url: "https://www.indiapost.gov.in/",
    keywords: "india post postal tracking post office"
  },
  {
    name: "RTI Online",
    description: "Submit online Right to Information applications to eligible public authorities.",
    category: "Government", type: "Government",
    url: "https://rtionline.gov.in/",
    keywords: "rti right to information application"
  },
  {
    name: "CPGRAMS",
    description: "Submit and track public grievance applications.",
    category: "Government", type: "Government",
    url: "https://pgportal.gov.in/",
    keywords: "complaint grievance government pgportal"
  },
  {
    name: "National Scholarship Portal",
    description: "Find and apply for eligible government scholarship schemes.",
    category: "Government", type: "Government",
    url: "https://scholarships.gov.in/",
    keywords: "national scholarship portal nsp student scholarship"
  },
  {
    name: "Ayushman Bharat PM-JAY",
    description: "Information and beneficiary services for eligible health coverage.",
    category: "Government", type: "Government",
    url: "https://pmjay.gov.in/",
    keywords: "ayushman bharat pmjay health card"
  },
  {
    name: "MahaDBT",
    description: "Maharashtra government scholarship and benefit application portal.",
    category: "Government", type: "Government",
    url: "https://mahadbt.maharashtra.gov.in/",
    keywords: "mahadbt scholarship maharashtra dbt"
  },
  {
    name: "Aaple Sarkar",
    description: "Maharashtra citizen services, certificates and applications.",
    category: "Government", type: "Government",
    url: "https://aaplesarkar.mahaonline.gov.in/",
    keywords: "aaple sarkar maharashtra certificate online"
  },
  {
    name: "Maharashtra Government",
    description: "Official portal of the Maharashtra state government.",
    category: "Government", type: "Government",
    url: "https://www.maharashtra.gov.in/",
    keywords: "maharashtra state government portal"
  },
  {
    name: "Maharashtra Police",
    description: "Maharashtra Police information and citizen services.",
    category: "Government", type: "Government",
    url: "https://www.mahapolice.gov.in/",
    keywords: "maharashtra police citizen services"
  },
  {
    name: "Maharashtra RERA",
    description: "Real estate project and agent information in Maharashtra.",
    category: "Government", type: "Government",
    url: "https://maharera.maharashtra.gov.in/",
    keywords: "maharera property real estate builder"
  },
  {
    name: "Maharashtra State Board",
    description: "Official Maharashtra State Board of Secondary and Higher Secondary Education.",
    category: "Education", type: "Government",
    url: "https://mahahsscboard.in/",
    keywords: "maharashtra board ssc hsc result"
  },
  {
    name: "Maharashtra Public Service Commission",
    description: "MPSC recruitment, examinations and candidate information.",
    category: "Jobs", type: "Government",
    url: "https://mpsc.gov.in/",
    keywords: "mpsc maharashtra public service commission exam"
  },
  {
    name: "Maharashtra e-Courts",
    description: "Access court case information and related services.",
    category: "Government", type: "Government",
    url: "https://services.ecourts.gov.in/",
    keywords: "court case ecourts judgement"
  },
  {
    name: "National Career Service",
    description: "Government employment, job search and career services.",
    category: "Jobs", type: "Government",
    url: "https://www.ncs.gov.in/",
    keywords: "ncs government jobs career employment"
  },

  // ================= EDUCATION =================

  {
    name: "SWAYAM",
    description: "Government-supported online courses and learning resources.",
    category: "Education", type: "Government",
    url: "https://swayam.gov.in/",
    keywords: "swayam online courses education"
  },
  {
    name: "DIKSHA",
    description: "Digital learning resources for students and teachers.",
    category: "Education", type: "Government",
    url: "https://diksha.gov.in/",
    keywords: "diksha learning school textbook"
  },
  {
    name: "NCERT",
    description: "Textbooks, educational resources and academic information.",
    category: "Education", type: "Government",
    url: "https://ncert.nic.in/",
    keywords: "ncert books textbook education"
  },
  {
    name: "ePathshala",
    description: "Access digital textbooks and learning materials.",
    category: "Education", type: "Government",
    url: "https://epathshala.nic.in/",
    keywords: "epathshala textbook books"
  },
  {
    name: "UGC",
    description: "University Grants Commission information and notices.",
    category: "Education", type: "Government",
    url: "https://www.ugc.gov.in/",
    keywords: "ugc university grants commission"
  },
  {
    name: "AICTE",
    description: "Technical education approvals, information and resources.",
    category: "Education", type: "Government",
    url: "https://www.aicte-india.org/",
    keywords: "aicte technical college engineering"
  },
  {
    name: "CBSE",
    description: "Central Board of Secondary Education information and results.",
    category: "Education", type: "Government",
    url: "https://www.cbse.gov.in/",
    keywords: "cbse school exam result"
  },
  {
    name: "NTA",
    description: "National Testing Agency examinations and announcements.",
    category: "Education", type: "Government",
    url: "https://nta.ac.in/",
    keywords: "nta exam entrance test"
  },
  {
    name: "National Digital Library",
    description: "Search digital learning resources and educational materials.",
    category: "Education", type: "Government",
    url: "https://ndl.iitkgp.ac.in/",
    keywords: "digital library books study"
  },
  {
    name: "IGNOU",
    description: "Open university admissions, courses and student services.",
    category: "Education", type: "Government",
    url: "https://www.ignou.ac.in/",
    keywords: "ignou distance education admission"
  },
  {
    name: "e-PG Pathshala",
    description: "Postgraduate-level e-learning materials and resources.",
    category: "Education", type: "Government",
    url: "https://epgp.inflibnet.ac.in/",
    keywords: "epg pathshala postgraduate study"
  },
  {
    name: "SWAYAM Prabha",
    description: "Educational television channels and learning resources.",
    category: "Education", type: "Government",
    url: "https://swayamprabha.gov.in/",
    keywords: "swayam prabha education channels"
  },

  // ================= JOBS =================

  {
    name: "UPSC",
    description: "Civil services and other central government examinations.",
    category: "Jobs", type: "Government",
    url: "https://upsc.gov.in/",
    keywords: "upsc civil services government recruitment"
  },
  {
    name: "SSC",
    description: "Staff Selection Commission recruitment and examinations.",
    category: "Jobs", type: "Government",
    url: "https://ssc.gov.in/",
    keywords: "ssc staff selection commission jobs"
  },
  {
    name: "Railway Recruitment Board",
    description: "Railway recruitment notifications and candidate services.",
    category: "Jobs", type: "Government",
    url: "https://www.rrbcdg.gov.in/",
    keywords: "railway rrb recruitment jobs"
  },
  {
    name: "Indian Army",
    description: "Official Indian Army recruitment and career information.",
    category: "Jobs", type: "Government",
    url: "https://joinindianarmy.nic.in/",
    keywords: "army bharti defence recruitment"
  },
  {
    name: "Indian Navy",
    description: "Indian Navy recruitment and career opportunities.",
    category: "Jobs", type: "Government",
    url: "https://www.joinindiannavy.gov.in/",
    keywords: "navy recruitment defence jobs"
  },
  {
    name: "Indian Air Force",
    description: "Air Force recruitment and career information.",
    category: "Jobs", type: "Government",
    url: "https://agnipathvayu.cdac.in/",
    keywords: "air force agniveervayu recruitment"
  },
  {
    name: "India Post GDS",
    description: "Gramin Dak Sevak recruitment information and applications.",
    category: "Jobs", type: "Government",
    url: "https://indiapostgdsonline.gov.in/",
    keywords: "post office gds recruitment"
  },
  {
    name: "Employment News",
    description: "Government job advertisements and recruitment updates.",
    category: "Jobs", type: "Government",
    url: "https://www.employmentnews.gov.in/",
    keywords: "employment news sarkari naukri"
  },
  {
    name: "Naukri",
    description: "Search private-sector jobs and career opportunities.",
    category: "Jobs", type: "Private",
    url: "https://www.naukri.com/",
    keywords: "naukri private jobs employment"
  },
  {
    name: "Indeed India",
    description: "Search jobs and explore career opportunities.",
    category: "Jobs", type: "Private",
    url: "https://in.indeed.com/",
    keywords: "indeed jobs private employment"
  },
  {
    name: "LinkedIn Jobs",
    description: "Discover job openings and professional opportunities.",
    category: "Jobs", type: "Private",
    url: "https://www.linkedin.com/jobs/",
    keywords: "linkedin jobs professional career"
  },
  {
    name: "Apna",
    description: "Explore jobs and local employment opportunities.",
    category: "Jobs", type: "Private",
    url: "https://apna.co/",
    keywords: "apna jobs local employment"
  },

  // ================= BANKING & FINANCE =================

  {
    name: "State Bank of India",
    description: "Official SBI banking, internet banking and customer services.",
    category: "Banking", type: "Public Sector",
    url: "https://sbi.bank.in/",
    keywords: "sbi state bank india public sector banking"
  },
  {
    name: "Bank of Baroda",
    description: "Official banking services, accounts and digital banking.",
    category: "Banking", type: "Public Sector",
    url: "https://bankofbaroda.bank.in/",
    keywords: "bank of baroda bob public sector"
  },
  {
    name: "Punjab National Bank",
    description: "Official PNB banking and online customer services.",
    category: "Banking", type: "Public Sector",
    url: "https://pnb.bank.in/",
    keywords: "pnb punjab national bank public sector"
  },
  {
    name: "Canara Bank",
    description: "Official Canara Bank online banking and customer services.",
    category: "Banking", type: "Public Sector",
    url: "https://www.canarabank.bank.in/",
    keywords: "canara bank public sector"
  },
  {
    name: "Union Bank of India",
    description: "Official Union Bank digital banking and financial services.",
    category: "Banking", type: "Public Sector",
    url: "https://www.unionbankonline.bank.in/",
    keywords: "union bank of india public sector"
  },
  {
    name: "Bank of India",
    description: "Official Bank of India customer and online banking services.",
    category: "Banking", type: "Public Sector",
    url: "https://bankofindia.bank.in/",
    keywords: "bank of india boi public sector"
  },
  {
    name: "HDFC Bank",
    description: "Private banking, cards, loans and online banking.",
    category: "Banking", type: "Private",
    url: "https://www.hdfc.bank.in/",
    keywords: "hdfc private bank loan"
  },
  {
    name: "ICICI Bank",
    description: "Digital banking, accounts and financial services.",
    category: "Banking", type: "Private",
    url: "https://www.icici.bank.in/",
    keywords: "icici private bank"
  },
  {
    name: "Axis Bank",
    description: "Banking, cards, loans and customer services.",
    category: "Banking", type: "Private",
    url: "https://www.axis.bank.in/",
    keywords: "axis bank private banking"
  },
  {
    name: "Kotak Mahindra Bank",
    description: "Online banking and financial products.",
    category: "Banking", type: "Private",
    url: "https://www.kotak.bank.in/",
    keywords: "kotak mahindra bank private"
  },
  {
    name: "Reserve Bank of India",
    description: "Central bank information, regulations and public resources.",
    category: "Banking", type: "Government",
    url: "https://www.rbi.org.in/",
    keywords: "rbi reserve bank india"
  },
  {
    name: "NPCI",
    description: "Information about UPI, RuPay and digital payment systems.",
    category: "Banking", type: "Government",
    url: "https://www.npci.org.in/",
    keywords: "npci upi rupay digital payment"
  },
  {
    name: "Paytm",
    description: "Digital payments and financial services.",
    category: "Banking", type: "Private",
    url: "https://paytm.com/",
    keywords: "paytm wallet payment"
  },
  {
    name: "PhonePe",
    description: "Digital payments and UPI services.",
    category: "Banking", type: "Private",
    url: "https://www.phonepe.com/",
    keywords: "phonepe upi payment"
  },

  // ================= HEALTHCARE =================

  {
    name: "National Health Portal",
    description: "Government health information and public resources.",
    category: "Healthcare", type: "Government",
    url: "https://www.nhp.gov.in/",
    keywords: "health government health information"
  },
  {
    name: "ABHA Health ID",
    description: "Access Ayushman Bharat Health Account information.",
    category: "Healthcare", type: "Government",
    url: "https://abha.abdm.gov.in/",
    keywords: "abha health id digital health"
  },
  {
    name: "eSanjeevani",
    description: "Government telemedicine and online doctor consultation service.",
    category: "Healthcare", type: "Government",
    url: "https://esanjeevani.mohfw.gov.in/",
    keywords: "esanjeevani doctor online consultation"
  },
  {
    name: "CoWIN",
    description: "Official vaccination platform and certificate services.",
    category: "Healthcare", type: "Government",
    url: "https://www.cowin.gov.in/",
    keywords: "cowin vaccine vaccination certificate"
  },
  {
    name: "Ministry of Health",
    description: "Health ministry updates, programmes and public information.",
    category: "Healthcare", type: "Government",
    url: "https://mohfw.gov.in/",
    keywords: "health ministry india"
  },
  {
    name: "AIIMS",
    description: "All India Institute of Medical Sciences official portal.",
    category: "Healthcare", type: "Government",
    url: "https://www.aiims.edu/",
    keywords: "aiims hospital medical"
  },
  {
    name: "Apollo Hospitals",
    description: "Hospital information and healthcare services.",
    category: "Healthcare", type: "Private",
    url: "https://www.apollohospitals.com/",
    keywords: "apollo hospital private healthcare"
  },
  {
    name: "Tata 1mg",
    description: "Explore healthcare information, medicines and services.",
    category: "Healthcare", type: "Private",
    url: "https://www.1mg.com/",
    keywords: "1mg tata healthcare medicine"
  },
  {
    name: "Practo",
    description: "Find doctors and explore appointment services.",
    category: "Healthcare", type: "Private",
    url: "https://www.practo.com/",
    keywords: "practo doctor appointment"
  },

  // ================= DIGITAL SERVICES =================

  {
    name: "Bharat BillPay",
    description: "Access supported bill payment services.",
    category: "Digital", type: "Government",
    url: "https://www.bharatbillpay.com/",
    keywords: "bharat billpay electricity water bill"
  },
  {
    name: "IRCTC",
    description: "Official railway ticket booking and travel services.",
    category: "Digital", type: "Government",
    url: "https://www.irctc.co.in/",
    keywords: "irctc train ticket railway booking"
  },
  {
    name: "National Vahan Portal",
    description: "Online vehicle-related transport services.",
    category: "Digital", type: "Government",
    url: "https://vahan.parivahan.gov.in/",
    keywords: "vahan vehicle registration transport"
  },
  {
    name: "Bharat Maps",
    description: "Government geospatial mapping resources.",
    category: "Digital", type: "Government",
    url: "https://bharatmaps.gov.in/",
    keywords: "bharat maps mapping"
  },
  {
    name: "GeM Portal",
    description: "Government e-Marketplace for public procurement.",
    category: "Digital", type: "Government",
    url: "https://gem.gov.in/",
    keywords: "gem government marketplace tender"
  },
  {
    name: "MahaOnline",
    description: "Maharashtra online citizen and government services.",
    category: "Digital", type: "Government",
    url: "https://www.mahaonline.gov.in/",
    keywords: "mahaonline maharashtra online services"
  },
  {
    name: "Cyber Crime Portal",
    description: "Report cybercrime complaints through the official portal.",
    category: "Digital", type: "Government",
    url: "https://cybercrime.gov.in/",
    keywords: "cyber crime online fraud complaint"
  },
  {
    name: "National Consumer Helpline",
    description: "Register consumer grievances and seek assistance.",
    category: "Digital", type: "Government",
    url: "https://consumerhelpline.gov.in/",
    keywords: "consumer complaint grahak helpline"
  },
  {
    name: "Google",
    description: "Search for information, websites and online resources.",
    category: "Digital", type: "Private",
    url: "https://www.google.com/",
    keywords: "google search internet"
  },
  {
    name: "Microsoft",
    description: "Access Microsoft products, tools and online services.",
    category: "Digital", type: "Private",
    url: "https://www.microsoft.com/",
    keywords: "microsoft software technology"
  },
  {
    name: "Amazon India",
    description: "Online shopping and marketplace services.",
    category: "Digital", type: "Private",
    url: "https://www.amazon.in/",
    keywords: "amazon shopping ecommerce"
  },
  {
    name: "Flipkart",
    description: "Online shopping and product marketplace.",
    category: "Digital", type: "Private",
    url: "https://www.flipkart.com/",
    keywords: "flipkart shopping ecommerce"
  },

  // ================= AGRICULTURE =================

  {
    name: "Agriculture Ministry",
    description: "Government agriculture schemes, policies and information.",
    category: "Agriculture", type: "Government",
    url: "https://agriwelfare.gov.in/",
    keywords: "agriculture ministry farmer कृषि मंत्रालय शेतकरी"
  },
  {
    name: "Soil Health Card",
    description: "Soil testing and soil health card information.",
    category: "Agriculture", type: "Government",
    url: "https://soilhealth.dac.gov.in/",
    keywords: "soil health card farmer soil test मृदा आरोग्य कार्ड माती परीक्षण"
  },
  {
    name: "e-NAM",
    description: "National Agriculture Market online trading platform.",
    category: "Agriculture", type: "Government",
    url: "https://enam.gov.in/",
    keywords: "enam mandi agriculture market किसान बाजार शेतमाल बाजार"
  },
  {
    name: "mKisan Portal",
    description: "Government of India agriculture portal providing farmers with crop-related advisories, SMS alerts and agricultural information.",
    category: "Agriculture", type: "Government",
    url: "https://mkisan.gov.in/",
    keywords: [
      "mkisan", "m kisan", "m-kisan", "m kisan portal",
      "farmer", "farmers", "agriculture", "crop advisory",
      "किसान", "शेतकरी", "शेती", "कृषी"
    ]
  },
  {
    name: "Kisan Call Centre",
    description: "Get agriculture-related assistance in your language. Toll-free number: 1800-180-1551.",
    category: "Agriculture", type: "Government",
    url: "https://dackkms.gov.in/account/aboutus.aspx",
    keywords: "kisan call centre farmer helpline 1800 180 1551 agriculture help किसान कॉल सेंटर शेतकरी मदत"
  },
  {
    name: "Maharashtra Agriculture Department",
    description: "Agriculture schemes and information for Maharashtra farmers.",
    category: "Agriculture", type: "Government",
    url: "https://krishi.maharashtra.gov.in/",
    keywords: "maharashtra krishi agriculture farmer महाराष्ट्र कृषी विभाग शेतकरी"
  },

  // ================= STATE SERVICES =================

  {
    name: "Gujarat Government",
    description: "Official Gujarat state government portal.",
    category: "Government", type: "Government",
    url: "https://gujaratindia.gov.in/",
    keywords: "gujarat state government"
  },
  {
    name: "Rajasthan Government",
    description: "Official Rajasthan government portal.",
    category: "Government", type: "Government",
    url: "https://rajasthan.gov.in/",
    keywords: "rajasthan state government"
  },
  {
    name: "Uttar Pradesh Government",
    description: "Official Uttar Pradesh government portal.",
    category: "Government", type: "Government",
    url: "https://up.gov.in/",
    keywords: "uttar pradesh up state government"
  },
  {
    name: "Madhya Pradesh Government",
    description: "Official Madhya Pradesh government portal.",
    category: "Government", type: "Government",
    url: "https://mp.gov.in/",
    keywords: "madhya pradesh mp state government"
  },
  {
    name: "Karnataka Government",
    description: "Official Karnataka state government portal.",
    category: "Government", type: "Government",
    url: "https://www.karnataka.gov.in/",
    keywords: "karnataka state government"
  },
  {
    name: "Telangana Government",
    description: "Official Telangana state government portal.",
    category: "Government", type: "Government",
    url: "https://www.telangana.gov.in/",
    keywords: "telangana state government"
  },
  {
    name: "Kerala Government",
    description: "Official Kerala state government portal.",
    category: "Government", type: "Government",
    url: "https://kerala.gov.in/",
    keywords: "kerala state government"
  },
  {
    name: "Tamil Nadu Government",
    description: "Official Tamil Nadu state government portal.",
    category: "Government", type: "Government",
    url: "https://www.tn.gov.in/",
    keywords: "tamil nadu state government"
  },
  {
    name: "Delhi Government",
    description: "Official Government of National Capital Territory of Delhi portal.",
    category: "Government", type: "Government",
    url: "https://delhi.gov.in/",
    keywords: "delhi state government"
  },
  {
    name: "Bihar Government",
    description: "Official Bihar state government portal.",
    category: "Government", type: "Government",
    url: "https://state.bihar.gov.in/",
    keywords: "bihar state government"
  }

];



/* =========================================================
   SEVASETU - ORGANIZED JAVASCRIPT
   HTML5 + CSS3 + Vanilla JavaScript

   Features:
   Search | Filters | Sorting | Service Cards
   Load More | Category Navigation | Mobile Menu
   Keyboard Shortcuts | Back To Top
========================================================= */


/* =========================================================
   1. CONFIGURATION
========================================================= */

const ITEMS_PER_PAGE = 9;

const DEFAULT_CATEGORY = "All";
const DEFAULT_TYPE = "All";
const DEFAULT_SORT = "popular";

let visibleServices = ITEMS_PER_PAGE;

let activeCategory = DEFAULT_CATEGORY;
let activeType = DEFAULT_TYPE;
let activeSearch = "";
let activeSort = DEFAULT_SORT;


/* =========================================================
   2. HTML ELEMENT REFERENCES
========================================================= */

const elements = {
  directorySearch: document.getElementById("directorySearch"),
  categoryFilter: document.getElementById("categoryFilter"),
  typeFilter: document.getElementById("typeFilter"),
  sortFilter: document.getElementById("sortFilter"),

  resultCount: document.getElementById("resultCount"),
  activeFilters: document.getElementById("activeFilters"),
  serviceGrid: document.getElementById("serviceGrid"),
  emptyState: document.getElementById("emptyState"),
  clearFilters: document.getElementById("clearFilters"),
  showingText: document.getElementById("showingText"),
  loadMore: document.getElementById("loadMore"),

  heroSearch: document.getElementById("heroSearch"),
  heroSearchInput: document.getElementById("heroSearchInput"),

  mobileToggle: document.getElementById("mobileToggle"),
  mainNav: document.getElementById("mainNav"),

  backTop: document.getElementById("backTop"),
  year: document.getElementById("year")
};


/* =========================================================
   3. CATEGORY ICON CONFIGURATION
========================================================= */

const CATEGORY_ICONS = {
  Government: "landmark",
  Education: "graduation-cap",
  Jobs: "briefcase-business",
  Banking: "wallet",
  Healthcare: "heart-pulse",
  Digital: "monitor",
  Agriculture: "sprout"
};


/* =========================================================
   4. GENERAL HELPER FUNCTIONS
========================================================= */

/**
 * Normalize text for English, Hindi and Marathi search.
 */
function normalizeText(value) {
  return String(value ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}


/**
 * Escape HTML to prevent unwanted HTML injection.
 */
function escapeHTML(value) {
  const entities = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  };

  return String(value ?? "").replace(
    /[&<>"']/g,
    character => entities[character]
  );
}


/**
 * Allow only HTTP and HTTPS URLs.
 */
function safeURL(value) {
  try {
    const url = new URL(value);

    if (
      url.protocol === "https:" ||
      url.protocol === "http:"
    ) {
      return url.href;
    }

    return "#";

  } catch {
    return "#";
  }
}


/**
 * Get category icon.
 */
function getCategoryIcon(category) {
  return CATEGORY_ICONS[category] || "globe";
}


/**
 * Get service styling class.
 *
 * Public Sector and Government use government styling,
 * but their original labels remain unchanged.
 */
function getServiceTypeClass(type) {
  if (
    type === "Government" ||
    type === "Public Sector"
  ) {
    return "government";
  }

  if (type === "Private") {
    return "private";
  }

  return "government";
}


/**
 * Support both string and array keywords.
 */
function getSearchableKeywords(keywords) {
  if (Array.isArray(keywords)) {
    return keywords.join(" ");
  }

  return String(keywords ?? "");
}


/**
 * Check whether an element exists.
 */
function elementExists(element) {
  return element instanceof HTMLElement;
}


/**
 * Refresh Lucide icons safely.
 */
function refreshIcons() {
  if (
    window.lucide &&
    typeof window.lucide.createIcons === "function"
  ) {
    window.lucide.createIcons();
  }
}


/* =========================================================
   5. SERVICE SEARCH
========================================================= */

/**
 * Search all relevant service fields.
 *
 * Every search word must match somewhere in the
 * service information. This improves multi-word search.
 */
function matchesSearch(service, searchValue) {
  if (!searchValue) return true;

  const searchableText = normalizeText([
    service.name,
    service.description,
    service.category,
    service.type,
    getSearchableKeywords(service.keywords)
  ].join(" "));

  const searchWords = normalizeText(searchValue)
    .split(" ")
    .filter(Boolean);

  return searchWords.every(word =>
    searchableText.includes(word)
  );
}


/* =========================================================
   6. FILTER AND SORT SERVICES
========================================================= */

function getFilteredServices() {
  let filtered = SERVICES.filter(service => {

    const searchMatches = matchesSearch(
      service,
      activeSearch
    );

    const categoryMatches =
      activeCategory === DEFAULT_CATEGORY ||
      service.category === activeCategory;

    const typeMatches =
      activeType === DEFAULT_TYPE ||
      service.type === activeType;

    return (
      searchMatches &&
      categoryMatches &&
      typeMatches
    );
  });


  // Alphabetical sorting
  if (activeSort === "az") {
    filtered.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }

  // Reverse alphabetical sorting
  else if (activeSort === "za") {
    filtered.sort((a, b) =>
      b.name.localeCompare(a.name)
    );
  }

  // Popular sorting preserves original database order.
  return filtered;
}


/* =========================================================
   7. CREATE SERVICE CARD
========================================================= */

function createServiceCard(service) {
  const name = escapeHTML(service.name);
  const description = escapeHTML(service.description);
  const category = escapeHTML(service.category);
  const type = escapeHTML(service.type);

  const icon = getCategoryIcon(service.category);
  const typeClass = getServiceTypeClass(service.type);

  const url = escapeHTML(safeURL(service.url));

  return `
    <article class="service-card">

      <div class="service-card-top">

        <div class="service-logo service-logo-${typeClass}">
          <i data-lucide="${icon}"></i>
        </div>

        <span class="service-type service-type-${typeClass}">
          ${type}
        </span>

      </div>

      <div class="service-content">

        <span class="service-category">
          ${category}
        </span>

        <h3>${name}</h3>

        <p>${description}</p>

      </div>

      <div class="service-card-footer">

        <a
          class="service-link"
          href="${url}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit ${name} website"
        >
          Visit Website
          <i data-lucide="external-link"></i>
        </a>

      </div>

    </article>
  `;
}


/* =========================================================
   8. RENDER SERVICE DIRECTORY
========================================================= */

function renderServices() {

  if (!elementExists(elements.serviceGrid)) {
    return;
  }

  const filteredServices = getFilteredServices();

  const totalServices = filteredServices.length;

  const displayedServices = filteredServices.slice(
    0,
    visibleServices
  );


  // Render service cards
  elements.serviceGrid.innerHTML = displayedServices
    .map(createServiceCard)
    .join("");


  // Total result count
  if (elements.resultCount) {
    elements.resultCount.textContent = totalServices;
  }


  // Showing result information
  if (elements.showingText) {

    if (totalServices === 0) {
      elements.showingText.textContent =
        "No services found";
    } else {
      elements.showingText.textContent =
        `Showing ${displayedServices.length} of ${totalServices} services`;
    }
  }


  // Empty state
  if (elements.emptyState) {
    elements.emptyState.hidden = totalServices !== 0;
    elements.emptyState.style.display =
      totalServices === 0 ? "block" : "none";
  }


  // Load More button
  if (elements.loadMore) {

    const hasMoreServices =
      displayedServices.length < totalServices;

    elements.loadMore.style.display =
      hasMoreServices ? "inline-flex" : "none";
  }


  // Update active filter chips
  renderActiveFilters();


  // Refresh icons
  refreshIcons();
}


/* =========================================================
   9. ACTIVE FILTER CHIPS
========================================================= */


function renderActiveFilters() {

  if (!elements.activeFilters) {
    return;
  }

  const chips = [];

  // Search chip
  if (activeSearch) {
    chips.push(`
      <button
        type="button"
        class="filter-chip"
        data-clear="search"
        aria-label="Clear search filter"
      >
        Search: ${escapeHTML(activeSearch)}
        <i data-lucide="x"></i>
      </button>
    `);
  }

  // Category chip
  if (activeCategory !== DEFAULT_CATEGORY) {
    chips.push(`
      <button
        type="button"
        class="filter-chip"
        data-clear="category"
        aria-label="Clear category filter"
      >
        ${escapeHTML(activeCategory)}
        <i data-lucide="x"></i>
      </button>
    `);
  }

  // Type chip
  if (activeType !== DEFAULT_TYPE) {
    chips.push(`
      <button
        type="button"
        class="filter-chip"
        data-clear="type"
        aria-label="Clear service type filter"
      >
        ${escapeHTML(activeType)}
        <i data-lucide="x"></i>
      </button>
    `);
  }

  // Show Clear Filters button when filters are active
  if (chips.length > 0) {
    chips.push(`
      <button
        type="button"
        class="outline-button"
        data-clear="all"
        aria-label="Clear all filters"
      >
        Clear Filters
        <i data-lucide="x"></i>
      </button>
    `);
  }

  elements.activeFilters.innerHTML = chips.length
    ? chips.join("")
    : "<span>Browse all services</span>";

  refreshIcons();
}



/* =========================================================
   10. SYNCHRONIZE FILTER CONTROLS
========================================================= */

function syncFilterControls() {

  if (elements.directorySearch) {
    elements.directorySearch.value = activeSearch;
  }

  if (elements.categoryFilter) {
    elements.categoryFilter.value = activeCategory;
  }

  if (elements.typeFilter) {
    elements.typeFilter.value = activeType;
  }

  if (elements.sortFilter) {
    elements.sortFilter.value = activeSort;
  }

  if (elements.heroSearchInput) {
    elements.heroSearchInput.value = activeSearch;
  }
}


/* =========================================================
   11. UPDATE FILTERS
========================================================= */

function updateFilters() {

  activeSearch = elements.directorySearch
    ? elements.directorySearch.value.trim()
    : "";

  activeCategory = elements.categoryFilter
    ? elements.categoryFilter.value
    : DEFAULT_CATEGORY;

  activeType = elements.typeFilter
    ? elements.typeFilter.value
    : DEFAULT_TYPE;

  activeSort = elements.sortFilter
    ? elements.sortFilter.value
    : DEFAULT_SORT;


  visibleServices = ITEMS_PER_PAGE;

  syncFilterControls();

  renderServices();
}


/* =========================================================
   12. RESET ALL FILTERS
========================================================= */

function resetFilters() {

  activeSearch = "";
  activeCategory = DEFAULT_CATEGORY;
  activeType = DEFAULT_TYPE;
  activeSort = DEFAULT_SORT;

  visibleServices = ITEMS_PER_PAGE;

  syncFilterControls();

  renderServices();
}


/* =========================================================
   13. DIRECTORY FILTER EVENTS
========================================================= */

if (elements.directorySearch) {
  elements.directorySearch.addEventListener(
    "input",
    updateFilters
  );
}

if (elements.categoryFilter) {
  elements.categoryFilter.addEventListener(
    "change",
    updateFilters
  );
}

if (elements.typeFilter) {
  elements.typeFilter.addEventListener(
    "change",
    updateFilters
  );
}

if (elements.sortFilter) {
  elements.sortFilter.addEventListener(
    "change",
    updateFilters
  );
}


/* =========================================================
   14. SHARED SEARCH FUNCTION
========================================================= */

function performSearch(searchValue) {

  activeSearch = String(searchValue ?? "").trim();

  activeCategory = DEFAULT_CATEGORY;
  activeType = DEFAULT_TYPE;

  visibleServices = ITEMS_PER_PAGE;

  syncFilterControls();

  renderServices();


  // Scroll to service directory
  const directory = document.getElementById("directory");

  if (directory) {
    directory.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
}


/* =========================================================
   15. HERO SEARCH
========================================================= */

if (elements.heroSearch) {

  elements.heroSearch.addEventListener(
    "submit",
    event => {

      event.preventDefault();

      const searchValue = elements.heroSearchInput
        ? elements.heroSearchInput.value
        : "";

      performSearch(searchValue);
    }
  );
}


/* =========================================================
   16. POPULAR SEARCH BUTTONS
========================================================= */

document.querySelectorAll("[data-search]").forEach(button => {

  button.addEventListener("click", event => {

    event.preventDefault();

    performSearch(button.dataset.search || "");
  });

});


/* =========================================================
   17. CATEGORY SELECTION
========================================================= */

function selectCategory(category) {

  activeCategory = category || DEFAULT_CATEGORY;

  activeSearch = "";
  activeType = DEFAULT_TYPE;

  visibleServices = ITEMS_PER_PAGE;

  syncFilterControls();

  renderServices();


  // Scroll to directory
  const directory = document.getElementById("directory");

  if (directory) {
    directory.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
}


/* =========================================================
   18. CATEGORY CARD EVENTS
========================================================= */

document.querySelectorAll(
  ".category-card[data-category]"
).forEach(button => {

  button.addEventListener("click", event => {

    event.preventDefault();

    selectCategory(button.dataset.category);
  });

});


/* =========================================================
   19. NAVIGATION CATEGORY LINKS
========================================================= */

document.querySelectorAll(
  "[data-nav-category]"
).forEach(link => {

  link.addEventListener("click", () => {

    selectCategory(link.dataset.navCategory);
  });

});


/* =========================================================
   20. STATE SEARCH BUTTONS
========================================================= */

document.querySelectorAll(
  "[data-state-search]"
).forEach(button => {

  button.addEventListener("click", event => {

    event.preventDefault();

    performSearch(
      button.dataset.stateSearch || "state"
    );
  });

});


/* =========================================================
   21. CLEAR ALL FILTERS BUTTON
========================================================= */

if (elements.clearFilters) {

  elements.clearFilters.addEventListener(
    "click",
    resetFilters
  );

}


/* =========================================================
   22. CLEAR INDIVIDUAL FILTER CHIPS
========================================================= */

if (elements.activeFilters) {

  elements.activeFilters.addEventListener(
    "click",
    event => {

      const button = event.target.closest("[data-clear]");

      if (!button) return;

      const filterName = button.dataset.clear;


      if (filterName === "all") {
  resetFilters();
  return;
}

if (filterName === "search") {
  activeSearch = "";
}

      else if (filterName === "category") {
        activeCategory = DEFAULT_CATEGORY;
      }

      else if (filterName === "type") {
        activeType = DEFAULT_TYPE;
      }

      else {
        return;
      }


      visibleServices = ITEMS_PER_PAGE;

      syncFilterControls();

      renderServices();
    }
  );

}


/* =========================================================
   23. LOAD MORE SERVICES
========================================================= */

if (elements.loadMore) {

  elements.loadMore.addEventListener("click", () => {

    visibleServices += ITEMS_PER_PAGE;

    renderServices();

  });

}


/* =========================================================
   24. MOBILE NAVIGATION
========================================================= */

function closeMobileMenu() {

  if (!elements.mainNav || !elements.mobileToggle) {
    return;
  }

  elements.mainNav.classList.remove("open");

  elements.mobileToggle.setAttribute(
    "aria-expanded",
    "false"
  );

  elements.mobileToggle.setAttribute(
    "aria-label",
    "Open navigation menu"
  );
}


function toggleMobileMenu() {

  if (!elements.mainNav || !elements.mobileToggle) {
    return;
  }

  const isOpen = elements.mainNav.classList.toggle("open");

  elements.mobileToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

  elements.mobileToggle.setAttribute(
    "aria-label",
    isOpen
      ? "Close navigation menu"
      : "Open navigation menu"
  );
}


if (elements.mobileToggle && elements.mainNav) {

  // Open and close menu
  elements.mobileToggle.addEventListener(
    "click",
    event => {

      event.preventDefault();
      event.stopPropagation();

      toggleMobileMenu();
    }
  );


  // Close after clicking navigation links
  elements.mainNav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", closeMobileMenu);

  });


  // Close when clicking outside navigation
  document.addEventListener("click", event => {

    const clickedInsideMenu =
      elements.mainNav.contains(event.target);

    const clickedToggle =
      elements.mobileToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {
      closeMobileMenu();
    }

  });

}


/* =========================================================
   25. KEYBOARD SHORTCUTS
========================================================= */

document.addEventListener("keydown", event => {

  const target = event.target;

  const isTyping =
    target &&
    (
      target.tagName === "INPUT" ||
      target.tagName === "TEXTAREA" ||
      target.isContentEditable
    );


  // Press "/" to focus directory search
  if (
    event.key === "/" &&
    !isTyping &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.altKey
  ) {

    event.preventDefault();

    if (elements.directorySearch) {
      elements.directorySearch.focus();
    }
  }


  // Escape closes mobile navigation
  if (event.key === "Escape") {
    closeMobileMenu();
  }

});


/* =========================================================
   26. BACK TO TOP
========================================================= */

if (elements.backTop) {

  window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {
      elements.backTop.classList.add("show");
    } else {
      elements.backTop.classList.remove("show");
    }

  });


  elements.backTop.addEventListener("click", () => {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });

}


/* =========================================================
   27. FOOTER YEAR
========================================================= */

if (elements.year) {

  elements.year.textContent =
    new Date().getFullYear();

}


/* =========================================================
   28. INITIALIZE SEVASETU
========================================================= */

function initializeSevaSetu() {

  // Reset initial filter values
  activeSearch = "";
  activeCategory = DEFAULT_CATEGORY;
  activeType = DEFAULT_TYPE;
  activeSort = DEFAULT_SORT;

  visibleServices = ITEMS_PER_PAGE;


  // Synchronize HTML controls
  syncFilterControls();


  // Initial directory render
  renderServices();


  // Initial icon rendering
  refreshIcons();


  // Initial mobile menu state
  closeMobileMenu();

}


/* =========================================================
   29. START WEBSITE
========================================================= */

if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    initializeSevaSetu,
    { once: true }
  );

} else {

  initializeSevaSetu();

}


/* =========================================================
   END OF SEVASETU JAVASCRIPT
========================================================= */
