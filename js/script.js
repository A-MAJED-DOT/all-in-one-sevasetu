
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
  description: "Check Ayushman Bharat PM-JAY eligibility and access beneficiary health coverage services.",
  category: "Healthcare",
  type: "Government",
  url: "https://beneficiary.nha.gov.in/",
  keywords: "ayushman bharat pmjay health card health insurance eligibility beneficiary आयुष्मान"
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
  category: "Agriculture",
  type: "Government",
  url: "https://mkisan.gov.in/",
  keywords: "mkisan m kisan m-kisan m kisan portal farmer farmers agriculture crop advisory किसान शेतकरी शेती कृषी"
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
  },


  // =====================================================
  // 109 TO 150 — 41 NEW VERIFIED SERVICE LISTINGS
  // =====================================================

  // ================= GOVERNMENT SERVICES =================

  // 110
  {
    name: "MahaFood",
    description: "Maharashtra Food, Civil Supplies and Consumer Protection Department services.",
    category: "Government", type: "Government",
    url: "https://mahafood.gov.in/en/",
    keywords: "mahafood ration food civil supplies maharashtra महाराष्ट्र अन्न पुरवठा"
  },

  // 111
  {
    name: "Maharashtra Ration Card Management System",
    description: "Apply for ration card services, corrections and other ration-related requests in Maharashtra.",
    category: "Government", type: "Government",
    url: "https://rcms.mahafood.gov.in/",
    keywords: "rcms ration card new application correction status महाराष्ट्र शिधापत्रिका"
  },

  // 112
  {
    name: "MahaBhumi Land Records",
    description: "Access Maharashtra land records, digitally signed 7/12 extracts and property records.",
    category: "Government", type: "Government",
    url: "https://mahabhumi.gov.in/",
    keywords: "mahabhumi land records 7 12 satbara 8a property card महाराष्ट्र जमीन अभिलेख"
  },

  // 113
  {
    name: "e-Chawadi Citizen Portal",
    description: "Access the Maharashtra citizen portal for online land revenue payments.",
    category: "Government", type: "Government",
    url: "https://echawadicitizen.mahabhumi.gov.in/",
    keywords: "e chawadi echawadi land revenue payment maharashtra ई चावडी"
  },

  // 114
  {
    name: "e-Mojni Maharashtra",
    description: "Access online land measurement application services in Maharashtra.",
    category: "Government", type: "Government",
    url: "https://emojni.mahabhumi.gov.in/citizensite/pgLogin.aspx",
    keywords: "e mojni land measurement survey maharashtra जमीन मोजणी"
  },

  // 115
  {
    name: "IGR Maharashtra",
    description: "Official Registration and Stamps Department portal for property registration and stamp duty services.",
    category: "Government", type: "Government",
    url: "https://igrmaharashtra.gov.in/Home",
    keywords: "igr registration stamps property registration stamp duty महाराष्ट्र नोंदणी"
  },

  // 116
  {
    name: "Maharashtra RTI Online",
    description: "File Right to Information applications and first appeals for Maharashtra government public authorities.",
    category: "Government", type: "Government",
    url: "https://rtionline.maharashtra.gov.in/",
    keywords: "maharashtra rti online right to information application माहिती अधिकार"
  },

  // 117
  {
    name: "Maharashtra e-Tender",
    description: "Find government tenders and procurement opportunities in Maharashtra.",
    category: "Government", type: "Government",
    url: "https://mahatenders.gov.in/nicgep/app",
    keywords: "mahatenders e tender government tender contract महाराष्ट्र निविदा"
  },

  // 118
  {
    name: "MahaVitaran",
    description: "Access Maharashtra electricity services, bill payments, new connections and consumer support.",
    category: "Digital", type: "Public Sector",
    url: "https://www.mahadiscom.in/en/home/",
    keywords: "mahavitaran msedcl electricity bill light bill new connection power महाराष्ट्र वीज बिल"
  },

  // 119
  {
    name: "Brihanmumbai Municipal Corporation",
    description: "Official BMC portal for Mumbai municipal information and citizen services.",
    category: "Government", type: "Government",
    url: "https://www.mcgm.gov.in/irj/portal/anonymous",
    keywords: "bmc mumbai municipal corporation civic services मुंबई महानगरपालिका"
  },

  // 120
  {
    name: "Maharashtra Grievance Redressal Portal",
    description: "Register and track complaints related to Maharashtra government services.",
    category: "Government", type: "Government",
    url: "https://grievances.maharashtra.gov.in/en",
    keywords: "maharashtra grievance complaint track token aaple sarkar तक्रार"
  },

  // 121
  {
    name: "UDID Disability Card",
    description: "Apply for a Unique Disability ID card and disability certificate.",
    category: "Government", type: "Government",
    url: "https://swavlambancard.gov.in/",
    keywords: "udid disability card certificate swavlamban divyang दिव्यांग प्रमाणपत्र"
  },

  // 122
  {
    name: "Jeevan Pramaan",
    description: "Generate and access Digital Life Certificates for eligible pensioners.",
    category: "Government", type: "Government",
    url: "https://jeevanpramaan.gov.in/",
    keywords: "jeevan pramaan digital life certificate pensioner pension जीवन प्रमाण"
  },

  // 123
  {
    name: "National Government Services Portal",
    description: "Discover government services and online application resources across India.",
    category: "Government", type: "Government",
    url: "https://services.india.gov.in/",
    keywords: "national government services india online citizen portal सरकारी सेवा"
  },

  // 124
  {
    name: "Open Government Data Platform",
    description: "Explore and download datasets published by Indian government departments.",
    category: "Digital", type: "Government",
    url: "https://data.gov.in/",
    keywords: "open government data datasets statistics india data portal"
  },

  // 125
  {
    name: "E-Way Bill Portal",
    description: "Generate and manage electronic way bills for applicable goods transportation.",
    category: "Digital", type: "Government",
    url: "https://ewaybillgst.gov.in/",
    keywords: "e way bill ewaybill gst goods transport invoice tax"
  },

  // ================= EDUCATION =================

  // 126
  {
    name: "National Institute of Open Schooling",
    description: "Explore open schooling admissions, examinations and student services.",
    category: "Education", type: "Government",
    url: "https://nios.ac.in/",
    keywords: "nios open schooling admission 10th 12th exam राष्ट्रीय मुक्त विद्यालय"
  },

  // 127
  {
    name: "NPTEL",
    description: "Learn from online courses offered by IITs and IISc.",
    category: "Education", type: "Government",
    url: "https://nptel.ac.in/",
    keywords: "nptel iit online courses engineering science certificate"
  },

  // 128
  {
    name: "Kendriya Vidyalaya Sangathan",
    description: "Access Kendriya Vidyalaya information, admission notices and student resources.",
    category: "Education", type: "Government",
    url: "https://kvsangathan.nic.in/",
    keywords: "kvs kendriya vidyalaya school admission केंद्रीय विद्यालय"
  },

  // 129
  {
    name: "eGyanKosh",
    description: "Explore digital study materials and learning resources from IGNOU and other institutions.",
    category: "Education", type: "Government",
    url: "https://egyankosh.ac.in/",
    keywords: "egyankosh ignou study material distance education digital library"
  },

  // 130
  {
    name: "National Academic Depository",
    description: "Access and verify digitised academic certificates, degrees and marksheets.",
    category: "Education", type: "Government",
    url: "https://nad.gov.in/",
    keywords: "nad academic depository degree certificate marksheet verification"
  },

  // 131
  {
    name: "National Council for Teacher Education",
    description: "Access teacher education regulations, recognised institution information and services.",
    category: "Education", type: "Government",
    url: "https://web.ncte.gov.in/en",
    keywords: "ncte teacher education b ed college recognition शिक्षक प्रशिक्षण"
  },

  // 132
  {
    name: "Academic Bank of Credits",
    description: "Access the academic credit account and related higher education services.",
    category: "Education", type: "Government",
    url: "https://abc.gov.in/",
    keywords: "academic bank credits abc apaar student credit higher education"
  },

  // 133
  {
    name: "Medical Counselling Committee",
    description: "Access NEET UG and PG medical counselling information, schedules and allotment services.",
    category: "Education", type: "Government",
    url: "https://mcc.nic.in/",
    keywords: "mcc neet counselling mbbs bds medical admission seat allotment"
  },

  // ================= JOBS =================

  // 134
  {
    name: "Institute of Banking Personnel Selection",
    description: "Find banking recruitment notifications, examinations and candidate services.",
    category: "Jobs", type: "Government",
    url: "https://www.ibps.in/",
    keywords: "ibps bank jobs po clerk rrb recruitment banking exam"
  },

  // 135
  {
    name: "RRB Apply",
    description: "Access online application services for Railway Recruitment Board examinations.",
    category: "Jobs", type: "Government",
    url: "https://www.rrbapply.gov.in/",
    keywords: "rrb apply railway recruitment registration railway jobs"
  },

  // 136
  {
    name: "AFCAT",
    description: "Access Indian Air Force Common Admission Test recruitment and candidate information.",
    category: "Jobs", type: "Government",
    url: "https://afcat.cdac.in/",
    keywords: "afcat air force recruitment flying ground duty defence jobs"
  },

  // 137
  {
    name: "Indian Coast Guard Recruitment",
    description: "Explore Indian Coast Guard recruitment notifications and application information.",
    category: "Jobs", type: "Government",
    url: "https://joinindiancoastguard.cdac.in/",
    keywords: "indian coast guard recruitment navik yantrik defence jobs"
  },

  // ================= BANKING & FINANCE =================

  // 138
  {
    name: "NABARD",
    description: "Explore rural development, agriculture finance and institutional support services.",
    category: "Banking", type: "Public Sector",
    url: "https://www.nabard.org/",
    keywords: "nabard rural development agriculture finance kisan loan"
  },

  // 139
  {
    name: "SIDBI",
    description: "Access financial support and development resources for micro, small and medium enterprises.",
    category: "Banking", type: "Public Sector",
    url: "https://www.sidbi.in/en/",
    keywords: "sidbi msme business loan small industries finance"
  },

  // 140
  {
    name: "Life Insurance Corporation of India",
    description: "Explore LIC insurance plans, policy services and customer facilities.",
    category: "Banking", type: "Public Sector",
    url: "https://www.licindia.in/",
    keywords: "lic life insurance policy premium claim customer services"
  },

  // 141
  {
    name: "SEBI",
    description: "Access securities market information, investor resources and complaint services.",
    category: "Banking", type: "Government",
    url: "https://www.sebi.gov.in/",
    keywords: "sebi stock market investor protection securities complaint"
  },

  // 142
  {
    name: "IRDAI",
    description: "Access insurance regulator information, consumer resources and insurance-related updates.",
    category: "Banking", type: "Government",
    url: "https://irdai.gov.in/",
    keywords: "irdai insurance regulator insurance complaint policyholder"
  },

  // ================= HEALTHCARE =================

  // 143
  {
    name: "Online Registration System",
    description: "Book appointments at participating government hospitals and access patient services.",
    category: "Healthcare", type: "Government",
    url: "https://ors.gov.in/",
    keywords: "ors hospital online registration appointment opd government hospital"
  },

  // 144
  {
    name: "e-RaktKosh",
    description: "Find blood availability, blood centres and blood donation information across India.",
    category: "Healthcare", type: "Government",
    url: "https://www.eraktkosh.mohfw.gov.in/eraktkoshPortal/",
    keywords: "eraktkosh blood bank blood availability donor donation रक्त बैंक"
  },

  // 145
  {
    name: "Central Government Health Scheme",
    description: "Access CGHS healthcare information and services for eligible beneficiaries.",
    category: "Healthcare", type: "Government",
    url: "https://cghs.mohfw.gov.in/",
    keywords: "cghs central government health scheme card hospital beneficiary"
  },

  // ================= AGRICULTURE =================

  // 146
  {
    name: "Pradhan Mantri Fasal Bima Yojana",
    description: "Access crop insurance registration, policy information and claim-related services.",
    category: "Agriculture", type: "Government",
    url: "https://pmfby.gov.in/",
    keywords: "pmfby crop insurance farmer fasal bima claim प्रधानमंत्री फसल बीमा"
  },

  // 147
  {
    name: "AGMARKNET",
    description: "Explore agricultural market prices, commodity arrivals and market information.",
    category: "Agriculture", type: "Government",
    url: "https://agmarknet.gov.in/",
    keywords: "agmarknet mandi market price crop arrivals agriculture बाजार भाव"
  },

  // 148
  {
    name: "Farmers Portal",
    description: "Find agriculture information, crop resources, schemes and farmer support services.",
    category: "Agriculture", type: "Government",
    url: "https://farmer.gov.in/",
    keywords: "farmers portal crop seeds fertilizer pesticides schemes किसान पोर्टल शेतकरी"
  },

  // 149
  {
    name: "PM Kisan Maandhan Yojana",
    description: "Explore the voluntary pension scheme for eligible small and marginal farmers.",
    category: "Agriculture", type: "Government",
    url: "https://pmkmy.gov.in/",
    keywords: "pm kisan maandhan pmkmy farmer pension किसान मानधन शेतकरी पेन्शन"
  },

  // 150
  {
    name: "Pradhan Mantri Matsya Sampada Yojana",
    description: "Explore government schemes and support for fisheries and fish farmers.",
    category: "Agriculture", type: "Government",
    url: "https://pmmsy.dof.gov.in/",
    keywords: "pmmsy fisheries fish farmer fish farming matsya sampada मत्स्य पालन"
  },

  // =====================================================
  // 151 TO 166 — 16 NEW SERVICE LISTINGS
  // =====================================================

  // ================= HEALTHCARE =================

  // 151
  {
    name: "Ayushman Bharat Beneficiary Portal",
    description: "Check Ayushman Bharat PM-JAY eligibility and access beneficiary services.",
    category: "Healthcare", type: "Government",
    url: "https://beneficiary.nha.gov.in/",
    keywords: "ayushman beneficiary portal pmjay eligibility health card आयुष्मान लाभार्थी"
  },

  // 152
  {
    name: "National Health Authority",
    description: "Explore national health programmes, digital health initiatives and healthcare information.",
    category: "Healthcare", type: "Government",
    url: "https://nha.gov.in/",
    keywords: "nha national health authority india health schemes"
  },

  // ================= EDUCATION =================

  // 153
  {
    name: "CUET UG",
    description: "Access the official Common University Entrance Test undergraduate examination portal.",
    category: "Education", type: "Government",
    url: "https://cuet.nta.nic.in/",
    keywords: "cuet ug nta university entrance exam admission"
  },

  // 154
  {
    name: "JEE Main",
    description: "Access Joint Entrance Examination Main information, applications and candidate services.",
    category: "Education", type: "Government",
    url: "https://jeemain.nta.nic.in/",
    keywords: "jee main engineering entrance exam nta iit admission"
  },

  // 155
  {
    name: "UGC NET",
    description: "Access UGC National Eligibility Test notifications, applications and examination updates.",
    category: "Education", type: "Government",
    url: "https://ugcnet.nta.nic.in/",
    keywords: "ugc net nta assistant professor research fellowship exam"
  },

  // 156
  {
    name: "National Apprenticeship Training Scheme",
    description: "Explore apprenticeship training opportunities and registration for eligible graduates and diploma holders.",
    category: "Education", type: "Government",
    url: "https://nats.education.gov.in/",
    keywords: "nats apprenticeship training diploma graduate student"
  },

  // ================= JOBS & SKILL DEVELOPMENT =================

  // 157
  {
    name: "Apprenticeship India",
    description: "Register and explore apprenticeship opportunities under the National Apprenticeship Promotion Scheme.",
    category: "Jobs", type: "Government",
    url: "https://www.apprenticeshipindia.gov.in/",
    keywords: "apprenticeship india apprenticeship jobs training aps"
  },

  // 158
  {
    name: "Skill India Digital Hub",
    description: "Discover skill development courses, certifications, training centres and career opportunities.",
    category: "Jobs", type: "Government",
    url: "https://www.skillindiadigital.gov.in/",
    keywords: "skill india digital hub sidh skill training courses certification"
  },

  // ================= GOVERNMENT SERVICES =================

  // 159
  {
    name: "myScheme",
    description: "Discover central and state government schemes based on eligibility and benefits.",
    category: "Government", type: "Government",
    url: "https://www.myscheme.gov.in/",
    keywords: "myscheme government yojana scheme eligibility benefits सरकारी योजना"
  },

  // 160
  {
    name: "PM Vishwakarma",
    description: "Access scheme information and support for eligible traditional artisans and craftspeople.",
    category: "Government", type: "Government",
    url: "https://pmvishwakarma.gov.in/",
    keywords: "pm vishwakarma artisan craftsman traditional worker scheme कारीगर"
  },

  // 161
  {
    name: "Central Public Procurement Portal",
    description: "Find central government tender notices and public procurement opportunities.",
    category: "Government", type: "Government",
    url: "https://eprocure.gov.in/eprocure/app",
    keywords: "cppp central public procurement portal government tender eprocurement"
  },

  // 162
  {
    name: "India Code",
    description: "Search central and state legislation, acts, rules and legal documents.",
    category: "Government", type: "Government",
    url: "https://www.indiacode.nic.in/",
    keywords: "india code laws acts legislation legal documents kanoon"
  },

  // ================= DIGITAL SERVICES =================

  // 163
  {
    name: "MeriPehchaan",
    description: "Use the Government of India's single sign-on platform to access connected online services.",
    category: "Digital", type: "Government",
    url: "https://meripehchaan.gov.in/",
    keywords: "meripehchaan national single sign on login digital identity"
  },

  // 164
  {
    name: "API Setu",
    description: "Discover government and enterprise APIs for digital integration and development.",
    category: "Digital", type: "Government",
    url: "https://apisetu.gov.in/",
    keywords: "api setu government api digital india developer integration"
  },

  // ================= AGRICULTURE & ENERGY =================

  // 165
  {
    name: "PM-KUSUM",
    description: "Explore solar energy support and scheme information for farmers.",
    category: "Agriculture", type: "Government",
    url: "https://pmkusum.mnre.gov.in/",
    keywords: "pm kusum solar pump farmer solar energy agriculture"
  },

  // 166
  {
    name: "PM Surya Ghar Muft Bijli Yojana",
    description: "Apply for rooftop solar scheme services and explore residential solar subsidy information.",
    category: "Digital", type: "Government",
    url: "https://pmsuryaghar.gov.in/",
    keywords: "pm surya ghar rooftop solar electricity subsidy muft bijli solar panel"
  },

  // =====================================================
  // 167 TO 180 — 14 NEW SERVICE LISTINGS
  // =====================================================

  // ================= FOOD SAFETY SERVICES =================

  // 167
  {
    name: "FoSCoS - FSSAI",
    description: "Apply for food business licenses and registrations, renewals and other food safety compliance services.",
    category: "Government", type: "Government",
    url: "https://foscos.fssai.gov.in/",
    keywords: "foscos fssai food license food registration restaurant hotel food business"
  },

  // 168
  {
    name: "Food Import Clearance System",
    description: "Access online food import clearance, consignment tracking and related services.",
    category: "Government", type: "Government",
    url: "https://fics.fssai.gov.in/",
    keywords: "fics food import clearance importer customs food consignment"
  },

  // 169
  {
    name: "FoSTaC",
    description: "Explore food safety training and certification programmes for food business operators.",
    category: "Education", type: "Government",
    url: "https://fostac.fssai.gov.in/",
    keywords: "fostac food safety training certification food supervisor fssai"
  },

  // 170
  {
    name: "Indian Food Laboratory Network",
    description: "Access laboratory registration, food testing network information and laboratory resources.",
    category: "Healthcare", type: "Government",
    url: "https://infolnet.fssai.gov.in/",
    keywords: "infolnet food laboratory testing food sample lab fssai"
  },

  // 171
  {
    name: "Food Safety Mitra",
    description: "Find food safety support professionals and explore Food Safety Mitra registration services.",
    category: "Government", type: "Government",
    url: "https://mitra.fssai.gov.in/",
    keywords: "food safety mitra fssai food business registration consultant"
  },

  // 172
  {
    name: "Food Fortification Resource Centre",
    description: "Explore information and resources related to food fortification and nutrition initiatives.",
    category: "Healthcare", type: "Government",
    url: "https://ffrc.fssai.gov.in/",
    keywords: "ffrc food fortification nutrition fortified food fssai"
  },

  // 173
  {
    name: "Jaivik Bharat",
    description: "Explore India's organic food identity and information about certified organic products.",
    category: "Agriculture", type: "Government",
    url: "https://jaivikbharat.fssai.gov.in/",
    keywords: "jaivik bharat organic food organic certification jaivik organic products"
  },

  // 174
  {
    name: "FSSAI Hygiene Rating",
    description: "Explore hygiene ratings and food safety information for food service establishments.",
    category: "Healthcare", type: "Government",
    url: "https://hygiene.fssai.gov.in/",
    keywords: "fssai hygiene rating restaurant food safety cleanliness"
  },

  // ================= MSME & BUSINESS SERVICES =================

  // 175
  {
    name: "Udyam Registration",
    description: "Register eligible micro, small and medium enterprises through the official MSME portal.",
    category: "Government", type: "Government",
    url: "https://udyamregistration.gov.in/",
    keywords: "udyam msme registration small business micro enterprise medium enterprise entrepreneur"
  },

  // 176
  {
    name: "MSME Samadhaan",
    description: "Register and track delayed payment complaints for eligible micro and small enterprises.",
    category: "Government", type: "Government",
    url: "https://samadhaan.msme.gov.in/",
    keywords: "msme samadhaan delayed payment business complaint small enterprise"
  },

  // 177
  {
    name: "MSME Sambandh",
    description: "Explore public procurement information and opportunities for micro and small enterprises.",
    category: "Government", type: "Government",
    url: "https://sambandh.msme.gov.in/",
    keywords: "msme sambandh public procurement government purchase small business tender"
  },

  // 178
  {
    name: "PMEGP",
    description: "Apply for the Prime Minister's Employment Generation Programme for eligible new micro-enterprises.",
    category: "Government", type: "Government",
    url: "https://pmegp.msme.gov.in/",
    keywords: "pmegp employment generation loan subsidy business entrepreneur self employment"
  },

  // 179
  {
    name: "SFURTI",
    description: "Explore support for traditional industries, artisan clusters and rural enterprise development.",
    category: "Government", type: "Government",
    url: "https://sfurti.msme.gov.in/",
    keywords: "sfurti traditional industry artisan cluster rural industry handicraft"
  },

  // 180
  {
    name: "MSME Incubation Scheme",
    description: "Explore incubation support for innovative ideas, entrepreneurship and business development.",
    category: "Jobs", type: "Government",
    url: "https://my.msme.gov.in/inc/",
    keywords: "msme incubation innovation startup business idea entrepreneurship"
  },

  // =====================================================
  // 181 TO 230 — 50 NEW SERVICE LISTINGS
  // =====================================================

  // ================= GOVERNMENT SERVICES =================

  // 181
  {
    name: "eGramSwaraj",
    description: "Access digital Panchayat planning, accounting, development activities and progress monitoring services.",
    category: "Government", type: "Government",
    url: "https://egramswaraj.gov.in/",
    keywords: "egramswaraj gram panchayat village development panchayat accounting rural governance ग्राम पंचायत"
  },

  // 182
  {
    name: "MGNREGA",
    description: "Access information about rural employment, job cards, work demand and employment records.",
    category: "Government", type: "Government",
    url: "https://nrega.dord.gov.in/",
    keywords: "mgnrega mnrega nrega rural employment job card rojgar guarantee ग्रामीण रोजगार मनरेगा"
  },

  // 183
  {
    name: "PM Awas Yojana Gramin",
    description: "Explore rural housing scheme information, beneficiary details and housing assistance.",
    category: "Government", type: "Government",
    url: "https://pmayg.dord.gov.in/",
    keywords: "pmayg pm awas yojana gramin rural housing home beneficiary आवास योजना घर"
  },

  // 184
  {
    name: "National Social Assistance Programme",
    description: "Access information about government social assistance and pension schemes for eligible beneficiaries.",
    category: "Government", type: "Government",
    url: "https://nsap.dord.gov.in/",
    keywords: "nsap social assistance pension old age widow disability government support वृद्धावस्था पेंशन"
  },

  // 185
  {
    name: "Pradhan Mantri Gram Sadak Yojana",
    description: "Explore rural road connectivity projects, scheme information and related services.",
    category: "Government", type: "Government",
    url: "https://pmgsy.nic.in/",
    keywords: "pmgsy rural road village connectivity gram sadak yojana ग्रामीण सड़क"
  },

  // 186
  {
    name: "DAY National Rural Livelihoods Mission",
    description: "Find information about rural self-help groups, livelihood development and community programmes.",
    category: "Government", type: "Government",
    url: "https://nrlm.dord.gov.in/",
    keywords: "day nrlm aajeevika self help group shg rural livelihood women empowerment आजीविका"
  },

  // 187
  {
    name: "CARA Adoption Portal",
    description: "Access official information and procedures for legal adoption in India.",
    category: "Government", type: "Government",
    url: "https://cara.wcd.gov.in/",
    keywords: "cara adoption child adoption adoptive parents legal adoption बाल दत्तक ग्रहण"
  },

  // 188
  {
    name: "Poshan Tracker",
    description: "Access information about nutrition services and related programmes for eligible beneficiaries.",
    category: "Government", type: "Government",
    url: "https://poshantracker.in/",
    keywords: "poshan tracker nutrition anganwadi child health women children पोषण आंगनवाड़ी"
  },

  // ================= EDUCATION =================

  // 189
  {
    name: "National Institutional Ranking Framework",
    description: "Explore official rankings of Indian universities, colleges and higher education institutions.",
    category: "Education", type: "Government",
    url: "https://www.nirfindia.org/",
    keywords: "nirf college ranking university institute education best colleges"
  },

  // 190
  {
    name: "AISHE",
    description: "Access All India Survey on Higher Education information, reports and institutional data.",
    category: "Education", type: "Government",
    url: "https://aishe.gov.in/",
    keywords: "aishe higher education survey college university statistics institutional data"
  },

  // 191
  {
    name: "National Anti-Ragging Portal",
    description: "Access anti-ragging information, student support resources and complaint facilities.",
    category: "Education", type: "Government",
    url: "https://antiragging.in/",
    keywords: "anti ragging student complaint college university helpline ragging prevention"
  },

  // 192
  {
    name: "SATHEE Learning Portal",
    description: "Explore free learning resources and preparation support for competitive entrance examinations.",
    category: "Education", type: "Government",
    url: "https://sathee.iitk.ac.in/",
    keywords: "sathee iit kanpur jee neet entrance exam preparation free learning"
  },

  // 193
  {
    name: "Vidyanjali",
    description: "Explore the government initiative connecting volunteers and contributors with schools.",
    category: "Education", type: "Government",
    url: "https://vidyanjali.education.gov.in/",
    keywords: "vidyanjali school education volunteer school development teaching support"
  },

  // 194
  {
    name: "PM eVIDYA",
    description: "Discover digital education resources and learning initiatives for students and teachers.",
    category: "Education", type: "Government",
    url: "https://pmevidya.education.gov.in/",
    keywords: "pm evidya digital education online learning students teachers school"
  },

  // 195
  {
    name: "Shodhganga",
    description: "Search and access Indian university research theses and doctoral dissertations.",
    category: "Education", type: "Government",
    url: "https://shodhganga.inflibnet.ac.in/",
    keywords: "shodhganga research thesis phd dissertation university academic research"
  },

  // ================= JOBS =================

  // 196
  {
    name: "Maharashtra Employment Exchange",
    description: "Access Maharashtra employment exchange registration and job-related services.",
    category: "Jobs", type: "Government",
    url: "https://rojgar.mahaswayam.gov.in/#/home/index",
    keywords: "maharashtra rojgar employment exchange job registration job seeker महाराष्ट्र रोजगार"
  },

  // 197
  {
    name: "Gujarat Anubandham",
    description: "Explore Gujarat employment registration, job matching and career opportunities.",
    category: "Jobs", type: "Government",
    url: "https://anubandham.gujarat.gov.in/",
    keywords: "anubandham gujarat employment exchange job seeker recruitment rojgar"
  },

  // 198
  {
    name: "Kerala Employment Exchange",
    description: "Access Kerala employment registration, candidate services and job-related information.",
    category: "Jobs", type: "Government",
    url: "https://www.employment.kerala.gov.in/",
    keywords: "kerala employment exchange registration jobs candidates recruitment"
  },

  // 199
  {
    name: "Haryana Employment Exchange",
    description: "Explore Haryana employment registration and government employment exchange services.",
    category: "Jobs", type: "Government",
    url: "https://www.hrex.gov.in/",
    keywords: "haryana hrex employment exchange registration jobs rojgar"
  },

  // 200
  {
    name: "Rajasthan Employment Exchange",
    description: "Access Rajasthan employment registration and job seeker services.",
    category: "Jobs", type: "Government",
    url: "https://rajemployment.rajasthan.gov.in/",
    keywords: "rajasthan employment exchange job registration rojgar recruitment"
  },

  // 201
  {
    name: "DDU-GKY Rozgar Manch",
    description: "Explore employment opportunities for candidates trained under the rural skill development programme.",
    category: "Jobs", type: "Government",
    url: "https://kaushalbharat.gov.in/site/rozgar-manch",
    keywords: "ddu gky rozgar manch rural jobs trained candidates employment livelihood"
  },

  // ================= BANKING & FINANCE =================

  // 202
  {
    name: "Pradhan Mantri Jan-Dhan Yojana",
    description: "Access financial inclusion scheme information, basic bank account details and beneficiary resources.",
    category: "Banking", type: "Government",
    url: "https://pmjdy.gov.in/",
    keywords: "pmjdy jan dhan yojana bank account financial inclusion zero balance जन धन योजना"
  },

  // 203
  {
    name: "JanSamarth Portal",
    description: "Discover and apply for eligible credit-linked government schemes through a unified platform.",
    category: "Banking", type: "Government",
    url: "https://www.jansamarth.in/",
    keywords: "jansamarth government loan credit linked scheme business agriculture subsidy"
  },

  // 204
  {
    name: "Jan Suraksha",
    description: "Explore government-supported social security insurance and pension scheme information.",
    category: "Banking", type: "Government",
    url: "https://jansuraksha.gov.in/",
    keywords: "jan suraksha pmjjby pmsby apy insurance pension social security"
  },

  // 205
  {
    name: "NPS Trust",
    description: "Access National Pension System information, subscriber resources and pension-related services.",
    category: "Banking", type: "Government",
    url: "https://npstrust.org.in/",
    keywords: "nps national pension system pension retirement investment subscriber"
  },

  // 206
  {
    name: "DICGC",
    description: "Learn about deposit insurance and protection for eligible bank depositors in India.",
    category: "Banking", type: "Government",
    url: "https://www.dicgc.org.in/",
    keywords: "dicgc deposit insurance bank deposits protection rbi savings account"
  },

  // 207
  {
    name: "RBI Sachet Portal",
    description: "Access financial awareness resources and report suspected illegal deposit-taking activities.",
    category: "Banking", type: "Government",
    url: "https://sachet.rbi.org.in/",
    keywords: "rbi sachet financial fraud illegal deposits complaint money schemes"
  },

  // ================= HEALTHCARE =================

  // 208
  {
    name: "National Health Mission",
    description: "Explore national health programmes, public health initiatives and healthcare resources.",
    category: "Healthcare", type: "Government",
    url: "https://nhm.gov.in/",
    keywords: "nhm national health mission public health healthcare programmes india"
  },

  // 209
  {
    name: "NOTTO",
    description: "Access official information about organ and tissue donation, transplantation and related services.",
    category: "Healthcare", type: "Government",
    url: "https://notto.mohfw.gov.in/",
    keywords: "notto organ donation tissue transplant donor registration organ donation"
  },

  // 210
  {
    name: "U-WIN Vaccination Platform",
    description: "Access vaccination-related services and information for eligible beneficiaries.",
    category: "Healthcare", type: "Government",
    url: "https://uwin.mohfw.gov.in/",
    keywords: "uwin vaccination immunization child vaccine pregnant women health"
  },

  // 211
  {
    name: "Reproductive and Child Health Portal",
    description: "Access reproductive, maternal and child health programme information and services.",
    category: "Healthcare", type: "Government",
    url: "https://rch.nhm.gov.in/RCH/",
    keywords: "rch reproductive child health maternal pregnancy newborn mother healthcare"
  },

  // 212
  {
    name: "Health Management Information System",
    description: "Explore national health programme monitoring and health information resources.",
    category: "Healthcare", type: "Government",
    url: "https://hmis.mohfw.gov.in/",
    keywords: "hmis health management information system health data statistics"
  },

  // 213
  {
    name: "Central Drugs Standard Control Organisation",
    description: "Access official drug regulatory information, approvals and pharmaceutical compliance resources.",
    category: "Healthcare", type: "Government",
    url: "https://cdsco.gov.in/",
    keywords: "cdsco drug control medicine approval pharmaceutical medical devices drug regulator"
  },

  // 214
  {
    name: "Nikshay TB Portal",
    description: "Access tuberculosis programme information and related patient and healthcare services.",
    category: "Healthcare", type: "Government",
    url: "https://nikshay.in/",
    keywords: "nikshay tuberculosis tb treatment patient notification healthcare tb programme"
  },

  // ================= DIGITAL SERVICES =================

  // 215
  {
    name: "National Single Window System",
    description: "Discover and apply for business approvals and regulatory clearances through a unified platform.",
    category: "Digital", type: "Government",
    url: "https://www.nsws.gov.in/",
    keywords: "nsws national single window system business approvals company registration clearances"
  },

  // 216
  {
    name: "PARIVESH Portal",
    description: "Access online environmental, forest and wildlife clearance application services.",
    category: "Digital", type: "Government",
    url: "https://parivesh.nic.in/",
    keywords: "parivesh environment clearance forest wildlife environmental approval"
  },

  // 217
  {
    name: "eSampada",
    description: "Access government estate services, accommodation information and related online facilities.",
    category: "Digital", type: "Government",
    url: "https://esampada.mohua.gov.in/",
    keywords: "esampada government accommodation estate booking quarters government housing"
  },

  // 218
  {
    name: "FASTag Portal",
    description: "Access FASTag account services, recharge facilities and related highway toll information.",
    category: "Digital", type: "Public Sector",
    url: "https://fastag.ihmcl.com/",
    keywords: "fastag recharge toll plaza highway tag balance vehicle ihmc"
  },

  // 219
  {
    name: "BharatKosh",
    description: "Make eligible non-tax payments to government departments through the official payment portal.",
    category: "Digital", type: "Government",
    url: "https://bharatkosh.gov.in/",
    keywords: "bharatkosh government payment non tax receipt online treasury payment"
  },

  // 220
  {
    name: "eChallan Parivahan",
    description: "Check traffic challans and access online challan payment services.",
    category: "Digital", type: "Government",
    url: "https://echallan.parivahan.gov.in/",
    keywords: "echallan traffic challan vehicle fine online payment parivahan"
  },

  // 221
  {
    name: "Startup India",
    description: "Explore startup recognition, entrepreneurship resources and government startup initiatives.",
    category: "Digital", type: "Government",
    url: "https://www.startupindia.gov.in/",
    keywords: "startup india entrepreneur startup recognition business innovation funding"
  },

  // 222
  {
    name: "India Meteorological Department",
    description: "Access weather forecasts, rainfall updates, warnings and meteorological information.",
    category: "Digital", type: "Government",
    url: "https://mausam.imd.gov.in/",
    keywords: "imd mausam weather forecast rain temperature cyclone warning मौसम बारिश"
  },

  // ================= AGRICULTURE =================

  // 223
  {
    name: "Agrimachinery Portal",
    description: "Access agricultural machinery information, mechanisation services and eligible subsidy resources.",
    category: "Agriculture", type: "Government",
    url: "https://agrimachinery.nic.in/",
    keywords: "agrimachinery farm machinery mechanization equipment subsidy agriculture farming"
  },

  // 224
  {
    name: "Kisan Rin Portal",
    description: "Access information and services related to agricultural credit and the Kisan Credit Card ecosystem.",
    category: "Agriculture", type: "Government",
    url: "https://fasalrin.gov.in/",
    keywords: "kisan rin portal kcc kisan credit card agriculture loan farmer credit"
  },

  // 225
  {
    name: "Mission for Integrated Development of Horticulture",
    description: "Explore government support and programme information for horticulture development.",
    category: "Agriculture", type: "Government",
    url: "https://midh.gov.in/",
    keywords: "midh horticulture fruit vegetable flowers nursery farming agriculture बागवानी"
  },

  // 226
  {
    name: "Pradhan Mantri Krishi Sinchayee Yojana",
    description: "Access information about irrigation development and water-use efficiency programmes for farmers.",
    category: "Agriculture", type: "Government",
    url: "https://pmksy.gov.in/",
    keywords: "pmksy irrigation water conservation drip irrigation sprinkler farming सिंचाई"
  },

  // 227
  {
    name: "Agriculture Infrastructure Fund",
    description: "Explore financing support and scheme information for eligible agricultural infrastructure projects.",
    category: "Agriculture", type: "Government",
    url: "https://agriinfra.dac.gov.in/",
    keywords: "agriculture infrastructure fund aif warehouse cold storage farmer business loan"
  },

  // 228
  {
    name: "Indian Council of Agricultural Research",
    description: "Explore agricultural research, education, technologies and farmer-focused resources.",
    category: "Agriculture", type: "Government",
    url: "https://icar.gov.in/",
    keywords: "icar agriculture research farming technology crops institute किसान कृषि अनुसंधान"
  },

  // 229
  {
    name: "APEDA",
    description: "Access agricultural and processed food export information, registration and trade resources.",
    category: "Agriculture", type: "Government",
    url: "https://apeda.gov.in/",
    keywords: "apeda agricultural export food export exporter registration international trade"
  },

  // 230
  {
    name: "PM Formalisation of Micro Food Processing Enterprises",
    description: "Explore government support and resources for eligible micro food processing businesses.",
    category: "Agriculture", type: "Government",
    url: "https://pmfme.mofpi.gov.in/",
    keywords: "pmfme food processing micro enterprise business subsidy food industry entrepreneur"
  },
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
    ? elements.directorySearch.value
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
