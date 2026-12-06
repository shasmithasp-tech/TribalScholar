const commonDocs = ["Aadhaar card", "Community certificate (ST)", "Income certificate", "Last marksheet", "Bank passbook"];

const schemes = [
  { id: 1, name: "Pre-Matric Scholarship for ST Students",
    who: "ST students studying in Class 9 and 10.",
    levels: ["Class 9-10"], incomeLimit: 250000, needsPremier: false,
    benefit: "Rs 225 per month for day scholars, Rs 525 per month for hostellers, for 10 months a year.",
    note: "Applications go through your State portal or the National Scholarship Portal.",
    portal: "https://scholarships.gov.in", documents: commonDocs.concat(["School bonafide certificate"]) },

  { id: 2, name: "Post-Matric Scholarship for ST Students",
    who: "ST students in any recognised course after Class 10.",
    levels: ["Class 11-12", "Diploma/ITI", "UG", "PG", "MPhil/PhD"], incomeLimit: 250000, needsPremier: false,
    benefit: "Compulsory fees (up to the State limit) plus a maintenance allowance of Rs 230 to Rs 1,200 per month, depending on the course.",
    note: "Applications go through your State portal or the National Scholarship Portal.",
    portal: "https://scholarships.gov.in", documents: commonDocs.concat(["Admission proof"]) },

  { id: 3, name: "National Scholarship (Top Class)",
    who: "ST students in notified premier institutes such as IITs, AIIMS and IIMs. Preference to girls, Divyang and PVTG students.",
    levels: ["UG", "PG"], incomeLimit: 600000, needsPremier: true,
    benefit: "Tuition fees, living expenses and allowances for books and computer, for the whole course.",
    note: "Institute must be on the Ministry's notified list. Selection is by merit.",
    portal: "https://scholarships.gov.in", documents: commonDocs.concat(["Admission letter from the institute"]) },

  { id: 4, name: "National Fellowship (MPhil and PhD)",
    who: "ST students doing MPhil or PhD in recognised universities. 750 fresh awards a year, chosen on Master's marks. Preference to girls, Divyang and PVTG students.",
    levels: ["MPhil/PhD"], incomeLimit: 0, needsPremier: false,
    benefit: "Rs 25,000 per month for MPhil and Rs 28,000 per month for PhD, plus contingency and HRA.",
    note: "The official page lists no income limit. Read the full guidelines.",
    portal: "https://fellowship.tribal.gov.in/",
    documents: ["Aadhaar card", "Community certificate (ST)", "Master's degree marksheet", "University admission or registration proof", "Bank passbook"] },

  { id: 5, name: "National Overseas Scholarship",
    who: "ST students going abroad for Master's, PhD or post-doctoral study. 20 awards a year, 3 reserved for PVTG students.",
    levels: ["PG", "MPhil/PhD"], incomeLimit: 600000, needsPremier: false,
    benefit: "Tuition fee, yearly maintenance of USD 15,400, contingency of USD 1,532, visa fee, medical insurance and air travel.",
    note: "Chosen by interview. You get 2 years after selection to get admission abroad.",
    portal: "https://overseas.tribal.gov.in/",
    documents: ["Aadhaar card", "Community certificate (ST)", "Income certificate", "Degree marksheet", "Passport copy", "Admission or offer letter"] }
];

const levelList = ["Class 9-10", "Class 11-12", "Diploma/ITI", "UG", "PG", "MPhil/PhD"];

const tribes = ["Adiyan", "Aranadan", "Eravallan", "Irular", "Kadar", "Kammara", "Kanikaran, Kanikkar", "Kaniyan, Kanyan", "Kattunayakan", "Kochu Velan", "Konda Kapus", "Kondareddis", "Koraga", "Kota", "Kudiya, Melakudi", "Kurichchan", "Kurumbas", "Kurumans", "Maha Malasar", "Malai Arayan", "Malai Pandaram", "Malai Vedan", "Malakkuravan", "Malasar", "Malayali", "Malayekandi", "Mannan", "Mudugar, Muduvan", "Muthuvan", "Pallayan", "Palliyan", "Palliyar", "Paniyan", "Sholaga", "Toda", "Uraly", "Narikoravan, Kurivikkaran"];

const districts = ["Ariyalur", "Chengalpattu", "Chennai", "Coimbatore", "Cuddalore", "Dharmapuri", "Dindigul", "Erode", "Kallakurichi", "Kancheepuram", "Kanyakumari", "Karur", "Krishnagiri", "Madurai", "Mayiladuthurai", "Nagapattinam", "Namakkal", "Nilgiris", "Perambalur", "Pudukkottai", "Ramanathapuram", "Ranipet", "Salem", "Sivagangai", "Tenkasi", "Thanjavur", "Theni", "Thoothukudi", "Tiruchirappalli", "Tirunelveli", "Tirupathur", "Tiruppur", "Tiruvallur", "Tiruvannamalai", "Tiruvarur", "Vellore", "Viluppuram", "Virudhunagar"];

const words = {
  en: { home: "Home", schemes: "Schemes", dashboard: "My Dashboard", help: "Help", officer: "Officer",
        tagline: "Scholarships for Tamil Nadu's tribal students, all in one place.", start: "Start my application",
        howTitle: "How to use this website",
        login: "Log in", register: "Register", name: "Full name", mobile: "Mobile number", password: "Password",
        logout: "Log out", save: "Save and check eligibility", eligible: "Eligible to apply",
        notEligible: "Not eligible", submit: "Submit application", status: "Status", payment: "Payment", select: "Select and upload documents", details: "Details", documents: "Documents", applied: "Applied Scholarships", yes: "Yes", no: "No" },

  ta: { home: "முகப்பு", schemes: "திட்டங்கள்", dashboard: "என் டாஷ்போர்டு", help: "உதவி", officer: "அதிகாரி",
        tagline: "தமிழ்நாட்டுப் பழங்குடி மாணவர்களுக்கான உதவித்தொகைகள், ஒரே இடத்தில்.", start: "என் விண்ணப்பத்தைத் தொடங்கு",
        howTitle: "இந்த இணையதளத்தை எப்படிப் பயன்படுத்துவது",
        login: "உள்நுழை", register: "பதிவு செய்", name: "முழு பெயர்", mobile: "மொபைல் எண்", password: "கடவுச்சொல்",
        logout: "வெளியேறு", save: "சேமித்து தகுதியைச் சரிபார்", eligible: "விண்ணப்பிக்கத் தகுதி",
        notEligible: "தகுதி இல்லை", submit: "விண்ணப்பத்தைச் சமர்ப்பி", status: "நிலை", payment: "பணம்", select: "தேர்ந்தெடுத்து ஆவணங்களைப் பதிவேற்று", details: "விவரங்கள்", documents: "ஆவணங்கள்", applied: "விண்ணப்பித்த உதவித்தொகைகள்", yes: "ஆம்", no: "இல்லை" }
};

let language = "en";

function t(key) {
  return words[language][key] || words.en[key];
}

const phrases = {
  "No scheme is open for you right now. Schemes you have already received are closed.": "இப்போது உங்களுக்குத் திறந்திருக்கும் திட்டம் எதுவும் இல்லை. ஏற்கனவே பெற்ற திட்டங்கள் முடிந்துவிட்டன.",
  "You have already received this scholarship.": "இந்த உதவித்தொகையை நீங்கள் ஏற்கனவே பெற்றுவிட்டீர்கள்.",
  "This scholarship is closed for you.": "இந்த உதவித்தொகை உங்களுக்கு முடிந்துவிட்டது.",
  "Already received": "ஏற்கனவே பெற்றது",
  "Where can I see all the scholarships I applied for?": "நான் விண்ணப்பித்த அனைத்து உதவித்தொகைகளையும் எங்கே பார்க்கலாம்?",
  "Open the Applied Scholarships tab. It lists every application with the date and time, status and payment.": "விண்ணப்பித்த உதவித்தொகைகள் தாவலைத் திறக்கவும். ஒவ்வொரு விண்ணப்பமும் தேதி, நேரம், நிலை, பணத்துடன் காட்டப்படும்.",
  "Applied on:": "விண்ணப்பித்த நேரம்:",
  "Decision on:": "முடிவு நேரம்:",
  "Withdrawn": "திரும்பப் பெறப்பட்டது",
  "Withdraw this application? You can apply again afterwards.": "இந்த விண்ணப்பத்தைத் திரும்பப் பெறவா? பிறகு மீண்டும் விண்ணப்பிக்கலாம்.",
  "Withdraw application": "விண்ணப்பத்தைத் திரும்பப் பெறு",
  "Yes, withdraw": "ஆம், திரும்பப் பெறு",
  "No, keep it": "இல்லை, வைத்திருங்கள்",
  "Start a new application": "புதிய விண்ணப்பத்தைத் தொடங்கு",
  "How can I apply for another scholarship?": "வேறு உதவித்தொகைக்கு மீண்டும் எப்படி விண்ணப்பிப்பது?",
  "Only one application can be active at a time. Withdraw it from the Status tab while it is under verification, or apply again if it is rejected. After you are paid you can start a new application for the next year.": "ஒரு நேரத்தில் ஒரு விண்ணப்பம் மட்டுமே செயலில் இருக்கலாம். சரிபார்ப்பில் இருக்கும்போது நிலை தாவலில் அதைத் திரும்பப் பெறலாம்; நிராகரிக்கப்பட்டால் மீண்டும் விண்ணப்பிக்கலாம். பணம் கிடைத்த பிறகு அடுத்த ஆண்டுக்கான புதிய விண்ணப்பத்தைத் தொடங்கலாம்.",
  "We added new questions (Tamil Nadu residence and district). Please fill in your details again.": "புதிய கேள்விகள் சேர்க்கப்பட்டுள்ளன (தமிழ்நாட்டில் வசிப்பு, மாவட்டம்). உங்கள் விவரங்களை மீண்டும் நிரப்புங்கள்.",
  "You are not eligible for any scheme with these details. Read the reasons below. If a detail is wrong, correct it in the Details tab.": "இந்த விவரங்களுடன் எந்தத் திட்டத்துக்கும் நீங்கள் தகுதியில்லை. கீழே உள்ள காரணங்களைப் படியுங்கள். ஏதேனும் விவரம் தவறாக இருந்தால் விவரங்கள் தாவலில் திருத்துங்கள்.",
  "Paid on:": "செலுத்தப்பட்ட தேதி:",
  "The scholarship amount is sent directly to your Aadhaar-linked bank account.": "உதவித்தொகைத் தொகை நேரடியாக உங்கள் ஆதார் இணைக்கப்பட்ட வங்கிக் கணக்கில் செலுத்தப்படும்.",
  "Do I have to pay anything on this website?": "இந்த இணையதளத்தில் நான் ஏதாவது பணம் செலுத்த வேண்டுமா?",
  "No. TribalScholar never takes money from students. If your application is approved, the scholarship amount is sent directly to your Aadhaar-linked bank account.": "இல்லை. TribalScholar மாணவர்களிடம் பணம் வாங்காது. உங்கள் விண்ணப்பம் அங்கீகரிக்கப்பட்டால் உதவித்தொகை நேரடியாக உங்கள் ஆதார் இணைக்கப்பட்ட வங்கிக் கணக்கில் செலுத்தப்படும்.",
  "Choose an eligible scheme to continue. You will upload your documents in the next step.": "தொடர தகுதியான திட்டத்தைத் தேர்ந்தெடுக்கவும். ஆவணங்களை அடுத்த படியில் பதிவேற்றுவீர்கள்.",
  "First choose an eligible scheme in the Schemes tab. Then you can upload your documents here.": "முதலில் திட்டங்கள் தாவலில் தகுதியான திட்டத்தைத் தேர்ந்தெடுக்கவும். பிறகு இங்கே ஆவணங்களைப் பதிவேற்றலாம்.",
  "Pre-Matric Scholarship for ST Students": "பழங்குடி மாணவர்களுக்கான முன்-மெட்ரிக் உதவித்தொகை",
  "Post-Matric Scholarship for ST Students": "பழங்குடி மாணவர்களுக்கான பிந்தைய-மெட்ரிக் உதவித்தொகை",
  "National Overseas Scholarship": "தேசிய வெளிநாட்டு உதவித்தொகை",
  "ST students studying in Class 9 and 10.": "9 மற்றும் 10ஆம் வகுப்பு படிக்கும் பழங்குடி மாணவர்கள்.",
  "ST students in any recognised course after Class 10.": "10ஆம் வகுப்புக்குப் பிறகு அங்கீகரிக்கப்பட்ட எந்தப் படிப்பிலும் உள்ள பழங்குடி மாணவர்கள்.",
  "ST students in notified premier institutes such as IITs, AIIMS and IIMs. Preference to girls, Divyang and PVTG students.": "IIT, AIIMS, IIM போன்ற அறிவிக்கப்பட்ட சிறந்த நிறுவனங்களில் உள்ள பழங்குடி மாணவர்கள். பெண்கள், மாற்றுத்திறனாளிகள், PVTG மாணவர்களுக்கு முன்னுரிமை.",
  "ST students doing MPhil or PhD in recognised universities. 750 fresh awards a year, chosen on Master's marks. Preference to girls, Divyang and PVTG students.": "அங்கீகரிக்கப்பட்ட பல்கலைக்கழகங்களில் எம்.பில் அல்லது பிஎச்.டி படிக்கும் பழங்குடி மாணவர்கள். ஆண்டுக்கு 750 புதிய விருதுகள், முதுகலை மதிப்பெண் அடிப்படையில். பெண்கள், மாற்றுத்திறனாளிகள், PVTG மாணவர்களுக்கு முன்னுரிமை.",
  "ST students going abroad for Master's, PhD or post-doctoral study. 20 awards a year, 3 reserved for PVTG students.": "முதுகலை, பிஎச்.டி அல்லது முனைவர் பட்டத்துக்குப் பிந்தைய படிப்புக்கு வெளிநாடு செல்லும் பழங்குடி மாணவர்கள். ஆண்டுக்கு 20 விருதுகள், 3 PVTG மாணவர்களுக்கு ஒதுக்கீடு.",
  "Rs 225 per month for day scholars, Rs 525 per month for hostellers, for 10 months a year.": "பகல் மாணவர்களுக்கு மாதம் ரூ 225, விடுதி மாணவர்களுக்கு மாதம் ரூ 525, ஆண்டுக்கு 10 மாதங்கள்.",
  "Compulsory fees (up to the State limit) plus a maintenance allowance of Rs 230 to Rs 1,200 per month, depending on the course.": "கட்டாயக் கட்டணம் (மாநில வரம்பு வரை) மற்றும் படிப்பைப் பொறுத்து மாதம் ரூ 230 முதல் ரூ 1,200 வரை பராமரிப்புப் படி.",
  "Tuition fees, living expenses and allowances for books and computer, for the whole course.": "முழுப் படிப்புக்கும் கல்விக் கட்டணம், வாழ்க்கைச் செலவு, புத்தகம் மற்றும் கணினிக்கான படிகள்.",
  "Rs 25,000 per month for MPhil and Rs 28,000 per month for PhD, plus contingency and HRA.": "எம்.பில்-க்கு மாதம் ரூ 25,000, பிஎச்.டி-க்கு மாதம் ரூ 28,000, கூடுதலாக தற்செலவு மற்றும் HRA.",
  "Tuition fee, yearly maintenance of USD 15,400, contingency of USD 1,532, visa fee, medical insurance and air travel.": "கல்விக் கட்டணம், ஆண்டு பராமரிப்பு 15,400 அமெரிக்க டாலர், தற்செலவு 1,532 டாலர், விசா கட்டணம், மருத்துவக் காப்பீடு, விமானப் பயணம்.",
  "Applications go through your State portal or the National Scholarship Portal.": "விண்ணப்பங்கள் உங்கள் மாநில இணையதளம் அல்லது தேசிய உதவித்தொகை இணையதளம் வழியாகச் செல்லும்.",
  "Institute must be on the Ministry's notified list. Selection is by merit.": "நிறுவனம் அமைச்சகத்தின் அறிவிக்கப்பட்ட பட்டியலில் இருக்க வேண்டும். தேர்வு தகுதி அடிப்படையில்.",
  "The official page lists no income limit. Read the full guidelines.": "அதிகாரப்பூர்வ பக்கத்தில் வருமான வரம்பு குறிப்பிடப்படவில்லை. முழு வழிகாட்டுதலைப் படியுங்கள்.",
  "Chosen by interview. You get 2 years after selection to get admission abroad.": "நேர்காணல் மூலம் தேர்வு. தேர்வுக்குப் பின் வெளிநாட்டில் சேர்க்கை பெற 2 ஆண்டுகள் உண்டு.",
  "Scholarship schemes of the Ministry of Tribal Affairs for Scheduled Tribe students living in Tamil Nadu.": "தமிழ்நாட்டில் வசிக்கும் பட்டியல் பழங்குடி மாணவர்களுக்கான பழங்குடியினர் நல அமைச்சகத்தின் உதவித்தொகைத் திட்டங்கள்.",
  "Source: tribal.nic.in (checked November 2026). Dates and amounts can change, so confirm on the official portal before you apply.": "ஆதாரம்: tribal.nic.in (நவம்பர் 2026-இல் சரிபார்க்கப்பட்டது). தேதிகளும் தொகைகளும் மாறலாம், எனவே விண்ணப்பிக்கும் முன் அதிகாரப்பூர்வ இணையதளத்தில் உறுதிசெய்யுங்கள்.",
  "Who can apply:": "யார் விண்ணப்பிக்கலாம்:",
  "Good to know:": "தெரிந்துகொள்ள:",
  "Documents needed:": "தேவையான ஆவணங்கள்:",
  "Admission letter from the institute": "நிறுவனத்தின் சேர்க்கைக் கடிதம்",
  "Admission proof": "சேர்க்கைச் சான்று",
  "Master's degree marksheet": "முதுகலை மதிப்பெண் சான்றிதழ்",
  "University admission or registration proof": "பல்கலைக்கழக சேர்க்கை அல்லது பதிவுச் சான்று",
  "Degree marksheet": "பட்டப்படிப்பு மதிப்பெண் சான்றிதழ்",
  "Passport copy": "கடவுச்சீட்டு நகல்",
  "-- Choose your tribe --": "-- உங்கள் பழங்குடியைத் தேர்ந்தெடுக்கவும் --",
  "Invalid mobile number. Enter 10 digits starting with 6, 7, 8 or 9.": "தவறான மொபைல் எண். 6, 7, 8 அல்லது 9-இல் தொடங்கும் 10 இலக்கங்களை உள்ளிடவும்.",
  "Invalid Aadhaar number. It must have 12 digits and cannot start with 0 or 1.": "தவறான ஆதார் எண். 12 இலக்கங்கள் இருக்க வேண்டும்; 0 அல்லது 1-இல் தொடங்கக் கூடாது.",
  "Invalid age. Enter a number between 10 and 60.": "தவறான வயது. 10 முதல் 60 வரையிலான எண்ணை உள்ளிடவும்.",
  "Invalid income. Enter a number (0 or more).": "தவறான வருமானம். 0 அல்லது அதற்கு மேற்பட்ட எண்ணை உள்ளிடவும்.",
  "Please choose your tribe from the list.": "பட்டியலில் இருந்து உங்கள் பழங்குடியைத் தேர்ந்தெடுக்கவும்.",
  "Invalid name. Enter your full name (at least 3 letters, no numbers).": "தவறான பெயர். உங்கள் முழுப் பெயரை உள்ளிடவும் (குறைந்தது 3 எழுத்துகள், எண்கள் கூடாது).",
  "Invalid password. Use at least 6 characters.": "தவறான கடவுச்சொல். குறைந்தது 6 எழுத்துகள் பயன்படுத்தவும்.",
  "Who can use TribalScholar?": "TribalScholar-ஐ யார் பயன்படுத்தலாம்?",
  "Scheduled Tribe students who live in Tamil Nadu. It shows the scholarship schemes of the Ministry of Tribal Affairs.": "தமிழ்நாட்டில் வசிக்கும் பட்டியல் பழங்குடி மாணவர்கள். இது பழங்குடியினர் நல அமைச்சகத்தின் உதவித்தொகைத் திட்டங்களைக் காட்டும்.",
  "See the Schemes page. The Ministry of Tribal Affairs has five.": "திட்டங்கள் பக்கத்தைப் பாருங்கள். பழங்குடியினர் நல அமைச்சகத்தில் ஐந்து உள்ளன.",
  "How do I know if I am eligible?": "நான் தகுதியுள்ளவரா என்று எப்படித் தெரிந்துகொள்வது?",
  "The Schemes tab checks your details against each scheme: Scheduled Tribe status, Tamil Nadu residence, course level and family income. A reason is shown when you are not eligible.": "திட்டங்கள் தாவல் உங்கள் விவரங்களை ஒவ்வொரு திட்டத்துடனும் ஒப்பிடும்: பழங்குடி நிலை, தமிழ்நாட்டில் வசிப்பு, படிப்பு நிலை, குடும்ப வருமானம். தகுதி இல்லையெனில் காரணம் காட்டப்படும்.",
  "Which documents do I need?": "எனக்கு எந்த ஆவணங்கள் தேவை?",
  "They are listed when you pick a scheme. Most need an Aadhaar card, community certificate, income certificate, marksheet and an Aadhaar-linked bank passbook.": "திட்டத்தைத் தேர்ந்தெடுக்கும்போது அவை காட்டப்படும். பெரும்பாலானவற்றுக்கு ஆதார் அட்டை, சமூகச் சான்றிதழ், வருமானச் சான்றிதழ், மதிப்பெண் சான்றிதழ், ஆதார் இணைக்கப்பட்ட வங்கிப் பாஸ்புக் தேவை.",
  "My mobile number or Aadhaar number shows as invalid.": "என் மொபைல் எண் அல்லது ஆதார் எண் தவறு என்று காட்டுகிறது.",
  "Enter a 10-digit mobile number starting with 6, 7, 8 or 9, and a 12-digit Aadhaar number that does not start with 0 or 1. Fields with a problem turn red.": "6, 7, 8 அல்லது 9-இல் தொடங்கும் 10 இலக்க மொபைல் எண்ணையும், 0 அல்லது 1-இல் தொடங்காத 12 இலக்க ஆதார் எண்ணையும் உள்ளிடவும். பிழை உள்ள இடங்கள் சிவப்பாக மாறும்.",
  "Can I change my details after applying?": "விண்ணப்பித்த பிறகு என் விவரங்களை மாற்றலாமா?",
  "No. Your details are locked while your application is active. You can withdraw it from the Status tab, or edit them if it is rejected, and then apply again.": "இல்லை. விண்ணப்பம் செயலில் இருக்கும் வரை உங்கள் விவரங்கள் பூட்டப்பட்டிருக்கும். நிலை தாவலில் அதைத் திரும்பப் பெறலாம், அல்லது நிராகரிக்கப்பட்டால் திருத்தி மீண்டும் விண்ணப்பிக்கலாம்.",
  "When will I get my payment?": "என் பணம் எப்போது கிடைக்கும்?",
  "Payment starts after your application is approved. You can see it on the Status tab.": "விண்ணப்பம் அங்கீகரிக்கப்பட்ட பிறகு பணம் தொடங்கும். நிலை தாவலில் பார்க்கலாம்.",
  "Register or log in": "பதிவு செய்யவும் அல்லது உள்நுழையவும்",
  "Click My Dashboard, then Register. Use your own mobile number and remember your password.": "என் டாஷ்போர்டை அழுத்தி, பதிவு செய் என்பதைத் தேர்ந்தெடுக்கவும். உங்கள் சொந்த மொபைல் எண்ணைப் பயன்படுத்தி கடவுச்சொல்லை நினைவில் வைத்திருங்கள்.",
  "Enter personal, ST, study and income details": "தனிப்பட்ட, பழங்குடி, கல்வி, வருமான விவரங்களை உள்ளிடவும்",
  "Fill in your details honestly. They decide which schemes you can see as eligible.": "உங்கள் விவரங்களை உண்மையாக நிரப்புங்கள். எந்தத் திட்டங்களுக்குத் தகுதி என்பதை இவையே தீர்மானிக்கும்.",
  "Check eligibility against each scheme": "ஒவ்வொரு திட்டத்துக்கும் தகுதியைச் சரிபார்க்கவும்",
  "Open the Schemes tab. Each scheme shows Eligible to apply or Not eligible with the reason.": "திட்டங்கள் தாவலைத் திறக்கவும். ஒவ்வொன்றும் தகுதி உண்டா இல்லையா என்பதையும் காரணத்தையும் காட்டும்.",
  "Choose an eligible scheme": "தகுதியான திட்டத்தைத் தேர்ந்தெடுக்கவும்",
  "Pick one scheme. You can have only one active application at a time.": "ஒரு திட்டத்தைத் தேர்ந்தெடுக்கவும். ஒரு நேரத்தில் ஒரு விண்ணப்பம் மட்டுமே செயலில் இருக்கலாம்.",
  "Upload and validate documents": "ஆவணங்களைப் பதிவேற்றி சரிபார்க்கவும்",
  "Upload every document as PDF, JPG or PNG under 2 MB. Missing or wrong files are rejected.": "ஒவ்வொரு ஆவணத்தையும் 2 MB-க்குள் PDF, JPG அல்லது PNG ஆகப் பதிவேற்றவும். விடுபட்ட அல்லது தவறான கோப்புகள் ஏற்கப்படாது.",
  "Submit for verification": "சரிபார்ப்புக்குச் சமர்ப்பிக்கவும்",
  "Check everything and submit. Your details are locked until the result comes.": "எல்லாவற்றையும் சரிபார்த்துச் சமர்ப்பிக்கவும். முடிவு வரும் வரை உங்கள் விவரங்கள் பூட்டப்படும்.",
  "Track status and payment": "நிலை மற்றும் பணத்தைக் கண்காணிக்கவும்",
  "Open the Status tab to see verification, approval and payment.": "சரிபார்ப்பு, ஒப்புதல், பணம் ஆகியவற்றைப் பார்க்க நிலை தாவலைத் திறக்கவும்.",
  "Follow these steps in order.": "இந்தப் படிகளை வரிசையாகப் பின்பற்றுங்கள்.",
  "Only Tamil Nadu residents can apply.": "தமிழ்நாட்டில் வசிப்பவர்கள் மட்டுமே விண்ணப்பிக்கலாம்.",
  "Do you live in Tamil Nadu?": "நீங்கள் தமிழ்நாட்டில் வசிக்கிறீர்களா?",
  "<label>District</label>": "<label>மாவட்டம்</label>",
  "Community certificate (ST)": "சமூகச் சான்றிதழ் (ST)",
  "School bonafide certificate": "பள்ளி போனாஃபைடு சான்றிதழ்",
  "Admission or offer letter": "சேர்க்கை அல்லது சலுகை கடிதம்",
  "No income limit stated": "வருமான வரம்பு குறிப்பிடப்படவில்லை",
  "Which scholarships are for tribal students?": "பழங்குடி மாணவர்களுக்கு எந்த உதவித்தொகைகள் உள்ளன?",
  "Why can I only have one application?": "நான் ஏன் ஒரே ஒரு விண்ணப்பம் மட்டும் வைத்திருக்கலாம்?",
  "A student who already gets a scholarship should not apply for another. If yours is rejected you can apply again.": "ஏற்கனவே உதவித்தொகை பெறும் மாணவர் வேறொன்றுக்கு விண்ணப்பிக்கக் கூடாது. உங்கள் விண்ணப்பம் நிராகரிக்கப்பட்டால் மீண்டும் விண்ணப்பிக்கலாம்.",
  "My file was refused.": "என் கோப்பு ஏற்கப்படவில்லை.",
  "Use a PDF, JPG or PNG under 2 MB.": "2 MB-க்குள் PDF, JPG அல்லது PNG பயன்படுத்தவும்.",
  "This number is already registered. Please log in.": "இந்த எண் ஏற்கனவே பதிவு செய்யப்பட்டுள்ளது. உள்நுழையவும்.",
  "Mobile number or password is wrong.": "மொபைல் எண் அல்லது கடவுச்சொல் தவறு.",
  "Your details are locked while you have an active application. You can withdraw it from the Status tab.": "செயலில் உள்ள விண்ணப்பம் இருக்கும் வரை உங்கள் விவரங்கள் பூட்டப்பட்டுள்ளன. நிலை தாவலில் அதைத் திரும்பப் பெறலாம்.",
  "Missing document: ": "விடுபட்ட ஆவணம்: ",
  ": use a PDF, JPG or PNG file.": ": PDF, JPG அல்லது PNG கோப்பைப் பயன்படுத்தவும்.",
  ": file is larger than 2 MB.": ": கோப்பு 2 MB-ஐ விடப் பெரியது.",
  "Wrong password.": "கடவுச்சொல் தவறு.",
  "Write a note for the student first.": "முதலில் மாணவருக்கு ஒரு குறிப்பு எழுதுங்கள்.",
  "Please fill in your details first.": "முதலில் உங்கள் விவரங்களை நிரப்புங்கள்.",
  "You already receive another scholarship, so a new application cannot be started.": "நீங்கள் ஏற்கனவே வேறு உதவித்தொகை பெறுகிறீர்கள், எனவே புதிய விண்ணப்பம் தொடங்க முடியாது.",
  "You already have an active application, so new applications are paused. Withdraw it in the Status tab, or apply again after it is paid or rejected.": "உங்களுக்கு ஏற்கனவே செயலில் உள்ள விண்ணப்பம் உள்ளது, எனவே புதிய விண்ணப்பங்கள் நிறுத்தப்பட்டுள்ளன. நிலை தாவலில் அதைத் திரும்பப் பெறலாம், அல்லது அது செலுத்தப்பட்ட அல்லது நிராகரிக்கப்பட்ட பிறகு மீண்டும் விண்ணப்பிக்கலாம்.",
  "You have not applied yet.": "நீங்கள் இன்னும் விண்ணப்பிக்கவில்லை.",
  "Upload every document (PDF, JPG or PNG, under 2 MB).": "அனைத்து ஆவணங்களையும் பதிவேற்றவும் (PDF, JPG அல்லது PNG, 2 MB-க்குள்).",
  "Officer note: ": "அதிகாரியின் குறிப்பு: ",
  "Only Scheduled Tribe students can apply.": "பட்டியல் பழங்குடி மாணவர்கள் மட்டுமே விண்ணப்பிக்கலாம்.",
  "Not available for ": "இதற்குக் கிடைக்காது: ",
  "Family income is above the limit.": "குடும்ப வருமானம் வரம்பைவிட அதிகம்.",
  "Your institute must be a notified premier institute.": "உங்கள் நிறுவனம் அறிவிக்கப்பட்ட சிறந்த நிறுவனமாக இருக்க வேண்டும்.",
  "<label>Age</label>": "<label>வயது</label>",
  "Tribe name": "பழங்குடி பெயர்",
  "Do you belong to a Scheduled Tribe?": "நீங்கள் பட்டியல் பழங்குடியைச் சேர்ந்தவரா?",
  "Current course level": "தற்போதைய படிப்பு நிலை",
  "Is your institute a notified premier institute (IIT, AIIMS, IIM)?": "உங்கள் நிறுவனம் அறிவிக்கப்பட்ட சிறந்த நிறுவனமா (IIT, AIIMS, IIM)?",
  "Family income per year (Rs)": "ஆண்டு குடும்ப வருமானம் (ரூ)",
  "Already receiving another scholarship?": "ஏற்கனவே வேறு உதவித்தொகை பெறுகிறீர்களா?",
  "Aadhaar number (12 digits)": "ஆதார் எண் (12 இலக்கங்கள்)",
  "Your details": "உங்கள் விவரங்கள்",
  ">Details</button>": ">விவரங்கள்</button>",
  "Aadhaar card": "ஆதார் அட்டை",
  "Income certificate": "வருமானச் சான்றிதழ்",
  "Last marksheet": "கடைசி மதிப்பெண் சான்றிதழ்",
  "Bank passbook": "வங்கிப் பாஸ்புக்",
  "National Scholarship (Top Class)": "தேசிய உதவித்தொகை (உயர்தர)",
  "National Fellowship (MPhil and PhD)": "தேசிய ஆய்வு உதவித்தொகை (எம்.பில் மற்றும் பிஎச்.டி)",
  "Official portal": "அதிகாரப்பூர்வ இணையதளம்",
  "Income limit:": "வருமான வரம்பு:",
  "Benefit:": "பலன்:",
  "For:": "இதற்கு:",
  " per year": " / ஆண்டு",
  "Under verification": "சரிபார்ப்பில் உள்ளது",
  "Approved": "அங்கீகரிக்கப்பட்டது",
  "Rejected": "நிராகரிக்கப்பட்டது",
  "Not started": "தொடங்கவில்லை",
  "Not applicable": "பொருந்தாது",
  "Pending": "நிலுவையில்",
  "Paid": "வழங்கப்பட்டது",
  "Note (needed to reject)": "குறிப்பு (நிராகரிக்கத் தேவை)",
  "Mark payment done": "பணம் வழங்கப்பட்டதாகக் குறி",
  "No applications yet.": "இன்னும் விண்ணப்பங்கள் இல்லை.",
  "Approve": "அங்கீகரி",
  "Reject": "நிராகரி"
};

function translateText(text) {
  if (language === "en") return text;
  for (const english in phrases) {
    text = text.split(english).join(phrases[english]);
  }
  return text;
}

let users = {};
let currentMobile = "";
let currentPage = "home";
let dashboardTab = "details";
let chosenScheme = null;
let askWithdraw = false;

function saveData() {
  try {
    localStorage.setItem("scholarData", JSON.stringify(users));
  } catch (e) {
  }
}

function loadData() {
  try {
    const saved = localStorage.getItem("scholarData");
    if (saved) {
      users = JSON.parse(saved);
    }
  } catch (e) {
    users = {};
  }
}

function setPage(html) {
  document.getElementById("page").innerHTML = translateText(html);
}

function showMessage(text, fieldId) {
  const redBoxes = document.querySelectorAll(".invalid");
  for (const box of redBoxes) box.classList.remove("invalid");

  document.getElementById("message").textContent = "\u26A0 " + translateText(text);

  if (fieldId) {
    const field = document.getElementById(fieldId);
    field.classList.add("invalid");
    field.focus();
  }
}

function getValue(id) {
  return document.getElementById(id).value.trim();
}

function isDigits(text, length) {
  if (text.length !== length) return false;
  for (let i = 0; i < text.length; i++) {
    if (text[i] < "0" || text[i] > "9") return false;
  }
  return true;
}

function scramble(text) {
  let number = 7;
  for (let i = 0; i < text.length; i++) {
    number = number * 31 + text.charCodeAt(i);
    number = number % 1000000007;
  }
  return String(number);
}

function statusClass(word) {
  if (word === "Approved" || word === "Paid") return "good";
  if (word === "Rejected") return "bad";
  if (word === "Not started" || word === "Not applicable" || word === "Withdrawn") return "grey";
  return "wait";
}

function findPaid(user, schemeId) {
  const all = (user.history || []).concat(user.application ? [user.application] : []);
  for (const app of all) {
    if (app.schemeId === schemeId && app.payment === "Paid") return app;
  }
  return null;
}

function nowText() {
  return new Date().toLocaleString("en-IN");
}

function archiveApplication(user) {
  if (user.application) {
    if (!user.history) user.history = [];
    user.history.push(user.application);
  }
}

function isValidMobile(text) {
  return isDigits(text, 10) && "6789".indexOf(text[0]) !== -1;
}

function isValidAadhaar(text) {
  return isDigits(text, 12) && text[0] !== "0" && text[0] !== "1";
}

function hasDigit(text) {
  for (const c of text) {
    if (c >= "0" && c <= "9") return true;
  }
  return false;
}

function checkEligibility(scheme, p) {
  if (p.isST !== "Yes") return "Only Scheduled Tribe students can apply.";
  if (p.inTN !== "Yes") return "Only Tamil Nadu residents can apply.";
  if (scheme.levels.indexOf(p.level) === -1) return "Not available for " + p.level + ".";
  if (scheme.incomeLimit > 0 && p.income > scheme.incomeLimit) return "Family income is above the limit.";
  if (scheme.needsPremier && p.premier !== "Yes") return "Your institute must be a notified premier institute.";
  return "";
}

function findScheme(id) {
  for (const scheme of schemes) {
    if (scheme.id === id) return scheme;
  }
  return { name: "Scheme no longer available", documents: [] };
}

function markMenu() {
  const ids = { home: "navHome", schemes: "navSchemes", dashboard: "navDashboard", help: "navHelp", officer: "navOfficer" };
  for (const page in ids) {
    document.getElementById(ids[page]).className = (page === currentPage) ? "on" : "";
  }
}

function drawPage() {
  markMenu();
  if (currentPage === "home") showHome();
  else if (currentPage === "schemes") showSchemes();
  else if (currentPage === "dashboard") showDashboard();
  else if (currentPage === "help") showHelp();
  else if (currentPage === "officer") showOfficer();
}

function showPage(name) {
  currentPage = name;
  drawPage();
}

function changeLanguage() {
  language = document.getElementById("languageBox").value;
  document.getElementById("navHome").textContent = t("home");
  document.getElementById("navSchemes").textContent = t("schemes");
  document.getElementById("navDashboard").textContent = t("dashboard");
  document.getElementById("navHelp").textContent = t("help");
  document.getElementById("navOfficer").textContent = t("officer");
  drawPage();
}

const howSteps = [
  ["Register or log in",
   "Click My Dashboard, then Register. Use your own mobile number and remember your password."],
  ["Enter personal, ST, study and income details",
   "Fill in your details honestly. They decide which schemes you can see as eligible."],
  ["Check eligibility against each scheme",
   "Open the Schemes tab. Each scheme shows Eligible to apply or Not eligible with the reason."],
  ["Choose an eligible scheme",
   "Pick one scheme. You can have only one active application at a time."],
  ["Upload and validate documents",
   "Upload every document as PDF, JPG or PNG under 2 MB. Missing or wrong files are rejected."],
  ["Submit for verification",
   "Check everything and submit. Your details are locked until the result comes."],
  ["Track status and payment",
   "Open the Status tab to see verification, approval and payment."]
];

function drawRing() {
  let shapes = "<circle cx='100' cy='100' r='62' fill='none' stroke-width='1.6'/>";
  for (let i = 0; i < 12; i++) {
    const angle = i * 30 * Math.PI / 180;
    const x = 100 + 62 * Math.sin(angle);
    const y = 100 - 62 * Math.cos(angle);
    shapes += "<g transform='translate(" + x + " " + y + ") rotate(" + (i * 30) + ") scale(1.1)'>" +
              "<circle cy='-15' r='3.2'/><polygon points='-6,-10 6,-10 0,0'/><polygon points='-6,10 6,10 0,0'/></g>";
  }
  return "<svg viewBox='0 0 200 200' fill='white' stroke='white' role='img' aria-label='Tribal art picture'>" + shapes + "</svg>";
}

function showHome() {
  let stepsHtml = "";
  for (let i = 0; i < howSteps.length; i++) {
    stepsHtml += "<div class='step'><i>" + (i + 1) + "</i><div><b>" + howSteps[i][0] + "</b><br>" + howSteps[i][1] + "</div></div>";
  }
  setPage(
    "<div class='hero'><div><h2>TribalScholar</h2><p>" + t("tagline") + "</p>" +
    "<button onclick=\"showPage('dashboard')\">" + t("start") + "</button>" +
    "<button class='plain' onclick=\"showPage('schemes')\">" + t("schemes") + "</button></div>" + drawRing() + "</div>" +
    "<h2>" + t("howTitle") + "</h2><p class='sub'>Follow these steps in order.</p>" + stepsHtml
  );
}

function showSchemes() {
  let html = "<h2>" + t("schemes") + "</h2>" +
    "<p class='sub'>Scholarship schemes of the Ministry of Tribal Affairs for Scheduled Tribe students living in Tamil Nadu.</p>";
  for (const s of schemes) {
    html += "<div class='box scheme'><h3>" + s.name + "</h3>" +
      "<p><b>Who can apply:</b> " + s.who + "</p>" +
      "<p><b>For:</b> " + s.levels.join(", ") + "</p>" +
      "<p><b>Income limit:</b> " + (s.incomeLimit > 0 ? "Rs " + s.incomeLimit + " per year" : "No income limit stated") + "</p>" +
      "<p><b>Benefit:</b> " + s.benefit + "</p>" +
      "<p><b>Good to know:</b> " + s.note + "</p>" +
      "<p><b>Documents needed:</b> " + s.documents.join(", ") + "</p>" +
      "<a href='" + s.portal + "' target='_blank'>Official portal</a></div>";
  }
  html += "<p class='sub'>Source: tribal.nic.in (checked November 2026). Dates and amounts can change, so confirm on the official portal before you apply.</p>";
  setPage(html);
}

const helpList = [
  ["Who can use TribalScholar?", "Scheduled Tribe students who live in Tamil Nadu. It shows the scholarship schemes of the Ministry of Tribal Affairs."],
  ["Which scholarships are for tribal students?", "See the Schemes page. The Ministry of Tribal Affairs has five."],
  ["How do I know if I am eligible?", "The Schemes tab checks your details against each scheme: Scheduled Tribe status, Tamil Nadu residence, course level and family income. A reason is shown when you are not eligible."],
  ["Which documents do I need?", "They are listed when you pick a scheme. Most need an Aadhaar card, community certificate, income certificate, marksheet and an Aadhaar-linked bank passbook."],
  ["Why can I only have one application?", "A student who already gets a scholarship should not apply for another. If yours is rejected you can apply again."],
  ["How can I apply for another scholarship?", "Only one application can be active at a time. Withdraw it from the Status tab while it is under verification, or apply again if it is rejected. After you are paid you can start a new application for the next year."],
  ["Where can I see all the scholarships I applied for?", "Open the Applied Scholarships tab. It lists every application with the date and time, status and payment."],
  ["My mobile number or Aadhaar number shows as invalid.", "Enter a 10-digit mobile number starting with 6, 7, 8 or 9, and a 12-digit Aadhaar number that does not start with 0 or 1. Fields with a problem turn red."],
  ["My file was refused.", "Use a PDF, JPG or PNG under 2 MB."],
  ["Can I change my details after applying?", "No. Your details are locked while your application is active. You can withdraw it from the Status tab, or edit them if it is rejected, and then apply again."],
  ["When will I get my payment?", "Payment starts after your application is approved. You can see it on the Status tab."],
  ["Do I have to pay anything on this website?", "No. TribalScholar never takes money from students. If your application is approved, the scholarship amount is sent directly to your Aadhaar-linked bank account."]
];

function showHelp() {
  let html = "<div class='box'><h2>" + t("help") + "</h2>";
  for (const item of helpList) {
    html += "<h3>" + item[0] + "</h3><p>" + item[1] + "</p>";
  }
  setPage(html + "</div>");
}

function showLoginForm(registering) {
  let html = "<div class='box small'><h2>" + (registering ? t("register") : t("login")) + "</h2>";
  if (registering) {
    html += "<label>" + t("name") + "</label><input id='fullName'>";
  }
  html += "<label>" + t("mobile") + "</label><input id='mobile' maxlength='10'>";
  html += "<label>" + t("password") + "</label><input id='password' type='password'>";
  html += "<p id='message' class='error'></p>";
  if (registering) {
    html += "<button onclick='doRegister()'>" + t("register") + "</button>" +
            "<button class='plain' onclick='showLoginForm(false)'>" + t("login") + "</button>";
  } else {
    html += "<button onclick='doLogin()'>" + t("login") + "</button>" +
            "<button class='plain' onclick='showLoginForm(true)'>" + t("register") + "</button>";
  }
  setPage(html + "</div>");
}

function doRegister() {
  const name = getValue("fullName");
  const mobile = getValue("mobile");
  const password = document.getElementById("password").value;

  if (name.length < 3 || hasDigit(name)) return showMessage("Invalid name. Enter your full name (at least 3 letters, no numbers).", "fullName");
  if (!isValidMobile(mobile)) return showMessage("Invalid mobile number. Enter 10 digits starting with 6, 7, 8 or 9.", "mobile");
  if (password.length < 6) return showMessage("Invalid password. Use at least 6 characters.", "password");
  if (users[mobile]) return showMessage("This number is already registered. Please log in.", "mobile");

  users[mobile] = { name: name, password: scramble(password), profile: null, application: null };
  currentMobile = mobile;
  saveData();
  dashboardTab = "details";
  showDashboard();
}

function doLogin() {
  const mobile = getValue("mobile");
  const password = document.getElementById("password").value;
  const user = users[mobile];

  if (!isValidMobile(mobile)) return showMessage("Invalid mobile number. Enter 10 digits starting with 6, 7, 8 or 9.", "mobile");
  if (!user || user.password !== scramble(password)) return showMessage("Mobile number or password is wrong.", "password");

  currentMobile = mobile;
  const hasApplied = user.application || (user.history && user.history.length > 0);
  if (hasApplied) {
    dashboardTab = "applied";
  } else {
    dashboardTab = (user.profile && user.profile.inTN) ? "schemes" : "details";
  }
  showDashboard();
}

function logout() {
  currentMobile = "";
  chosenScheme = null;
  showPage("home");
}

function showDashboard() {
  if (currentMobile === "") {
    showLoginForm(false);
    return;
  }
  const user = users[currentMobile];

  const steps = [["applied", t("applied")], ["details", t("details")], ["schemes", t("schemes")], ["documents", t("documents")], ["status", t("status")]];
  let bar = "<div class='tabs'>";
  for (const step of steps) {
    const numbered = (step[0] !== "applied") ? "step" : "";
    const cls = ((dashboardTab === step[0]) ? "on " : "") + numbered;
    bar += "<button class='" + cls + "' onclick=\"openTab('" + step[0] + "')\">" + step[1] + "</button>";
  }
  bar += "<button class='logout' onclick='logout()'>" + t("logout") + "</button></div>";

  setPage("<h2>" + t("dashboard") + " - " + user.name + "</h2>" + bar + "<div id='tab'></div>");

  if (dashboardTab === "details") showDetailsForm();
  else if (dashboardTab === "schemes") showEligibleSchemes();
  else if (dashboardTab === "documents") showDocumentForm();
  else if (dashboardTab === "applied") showApplied();
  else showStatus();
}

function openTab(name) {
  dashboardTab = name;
  askWithdraw = false;
  showDashboard();
}

function tabHtml(html) {
  document.getElementById("tab").innerHTML = translateText(html);
}

function showDetailsForm() {
  let levelOptions = "";
  for (const level of levelList) levelOptions += "<option>" + level + "</option>";
  let tribeOptions = "";
  for (const tribe of tribes) tribeOptions += "<option>" + tribe + "</option>";
  let districtOptions = "";
  for (const d of districts) districtOptions += "<option>" + d + "</option>";

  const yesNo = "<option value='Yes'>" + t("yes") + "</option><option value='No'>" + t("no") + "</option>";
  const noYes = "<option value='No'>" + t("no") + "</option><option value='Yes'>" + t("yes") + "</option>";

  tabHtml(
    "<div class='box'><h3>Your details</h3>" +
    "<label>Age</label><input id='age' type='number'>" +
    "<label>Do you belong to a Scheduled Tribe?</label><select id='isST' onchange='updateForm()'>" + yesNo + "</select>" +
    "<div id='tribeRow'><label>Tribe name</label><select id='tribe'><option value=''>-- Choose your tribe --</option>" + tribeOptions + "</select></div>" +
    "<label>Do you live in Tamil Nadu?</label><select id='inTN' onchange='updateForm()'>" + yesNo + "</select>" +
    "<div id='districtRow'><label>District</label><select id='district'>" + districtOptions + "</select></div>" +
    "<label>Current course level</label><select id='level' onchange='updateForm()'>" + levelOptions + "</select>" +
    "<div id='premierRow'><label>Is your institute a notified premier institute (IIT, AIIMS, IIM)?</label><select id='premier'>" + noYes + "</select></div>" +
    "<label>Family income per year (Rs)</label><input id='income' type='number'>" +
    "<label>Already receiving another scholarship?</label><select id='other'>" + noYes + "</select>" +
    "<label>Aadhaar number (12 digits)</label><input id='aadhaar' maxlength='12'>" +
    "<p id='message' class='error'></p>" +
    "<button onclick='saveDetails()'>" + t("save") + "</button></div>"
  );
  updateForm();
}

function updateForm() {
  const isST = getValue("isST") === "Yes";
  const inTN = getValue("inTN") === "Yes";
  const level = getValue("level");
  document.getElementById("tribeRow").style.display = isST ? "block" : "none";
  document.getElementById("districtRow").style.display = inTN ? "block" : "none";
  document.getElementById("premierRow").style.display = (level === "UG" || level === "PG") ? "block" : "none";
}

function saveDetails() {
  const user = users[currentMobile];
  if (user.application && user.application.status !== "Rejected") {
    return showMessage("Your details are locked while you have an active application. You can withdraw it from the Status tab.");
  }

  const age = Number(getValue("age"));
  const tribe = getValue("tribe");
  const income = getValue("income");
  const aadhaar = getValue("aadhaar");

  if (!(age >= 10 && age <= 60)) return showMessage("Invalid age. Enter a number between 10 and 60.", "age");
  if (getValue("isST") === "Yes" && tribe === "") return showMessage("Please choose your tribe from the list.", "tribe");
  if (income === "" || Number(income) < 0) return showMessage("Invalid income. Enter a number (0 or more).", "income");
  if (!isValidAadhaar(aadhaar)) return showMessage("Invalid Aadhaar number. It must have 12 digits and cannot start with 0 or 1.", "aadhaar");

  user.profile = {
    age: age, tribe: (getValue("isST") === "Yes" ? tribe : ""), inTN: getValue("inTN"), district: (getValue("inTN") === "Yes" ? getValue("district") : ""), isST: getValue("isST"), level: getValue("level"),
    premier: (getValue("level") === "UG" || getValue("level") === "PG") ? getValue("premier") : "No", income: Number(income), other: getValue("other"),
    aadhaarLast4: aadhaar.slice(-4)
  };
  saveData();
  openTab("schemes");
}

function showEligibleSchemes() {
  const user = users[currentMobile];
  if (!user.profile) {
    tabHtml("<div class='box'><p>Please fill in your details first.</p></div>");
    return;
  }
  if (!user.profile.inTN) {
    tabHtml("<div class='box'><p>We added new questions (Tamil Nadu residence and district). Please fill in your details again.</p><button onclick=\"openTab('details')\">" + t("details") + "</button></div>");
    return;
  }
  if (user.profile.other === "Yes") {
    tabHtml("<div class='box'><p>You already receive another scholarship, so a new application cannot be started.</p></div>");
    return;
  }

  const hasActive = user.application && user.application.status !== "Rejected";
  let html = "";
  let eligibleCount = 0;
  let closedCount = 0;
  for (const s of schemes) {
    const paid = findPaid(user, s.id);
    if (paid) {
      closedCount++;
      html += "<div class='box'><h3>" + s.name + "</h3><p>" + s.benefit + "</p>" +
        "<span class='tag grey'>Already received</span> This scholarship is closed for you. Paid on: " + (paid.paidOn || "-") + "</div>";
      continue;
    }
    const reason = checkEligibility(s, user.profile);
    html += "<div class='box'><h3>" + s.name + "</h3><p>" + s.benefit + "</p>";
    if (reason !== "") {
      html += "<span class='tag bad'>" + t("notEligible") + "</span> " + reason;
    } else {
      html += "<span class='tag good'>" + t("eligible") + "</span>";
      eligibleCount++;
      if (!hasActive) html += "<br><button onclick='chooseScheme(" + s.id + ")'>" + t("select") + "</button>";
    }
    html += "</div>";
  }
  if (hasActive) html = "<p class='box'>You already have an active application, so new applications are paused. Withdraw it in the Status tab, or apply again after it is paid or rejected.</p>" + html;
  else if (eligibleCount === 0 && closedCount > 0) html = "<p class='box'>No scheme is open for you right now. Schemes you have already received are closed.</p>" + html;
  else if (eligibleCount === 0) html = "<p class='box'>You are not eligible for any scheme with these details. Read the reasons below. If a detail is wrong, correct it in the Details tab.</p>" + html;
  else html = "<p class='sub'>Choose an eligible scheme to continue. You will upload your documents in the next step.</p>" + html;
  tabHtml(html);
}

function chooseScheme(id) {
  chosenScheme = findScheme(id);
  openTab("documents");
}

function showDocumentForm() {
  if (chosenScheme === null) {
    tabHtml("<div class='box'><p>First choose an eligible scheme in the Schemes tab. Then you can upload your documents here.</p></div>");
    return;
  }
  let html = "<div class='box'><h3>" + chosenScheme.name + "</h3><p>Upload every document (PDF, JPG or PNG, under 2 MB).</p>";
  for (let i = 0; i < chosenScheme.documents.length; i++) {
    html += "<label>" + chosenScheme.documents[i] + "</label><input type='file' id='file" + i + "'>";
  }
  html += "<p id='message' class='error'></p><button onclick='submitApplication()'>" + t("submit") + "</button></div>";
  tabHtml(html);
}

function submitApplication() {
  if (findPaid(users[currentMobile], chosenScheme.id)) {
    return showMessage("You have already received this scholarship.");
  }
  for (let i = 0; i < chosenScheme.documents.length; i++) {
    const file = document.getElementById("file" + i).files[0];
    const docName = chosenScheme.documents[i];

    if (!file) return showMessage("Missing document: " + docName, "file" + i);

    const name = file.name.toLowerCase();
    const okType = name.endsWith(".pdf") || name.endsWith(".jpg") || name.endsWith(".jpeg") || name.endsWith(".png");
    if (!okType) return showMessage(docName + ": use a PDF, JPG or PNG file.", "file" + i);
    if (file.size > 2 * 1024 * 1024) return showMessage(docName + ": file is larger than 2 MB.", "file" + i);
  }

  archiveApplication(users[currentMobile]);
  users[currentMobile].application = {
    schemeId: chosenScheme.id, status: "Under verification", payment: "Not started", note: "", appliedOn: nowText()
  };
  saveData();
  chosenScheme = null;
  openTab("status");
}

function showApplied() {
  const user = users[currentMobile];
  const list = [];
  if (user.application) list.push(user.application);
  if (user.history) {
    for (let i = user.history.length - 1; i >= 0; i--) list.push(user.history[i]);
  }
  if (list.length === 0) {
    tabHtml("<div class='box'><p>You have not applied yet.</p></div>");
    return;
  }
  let html = "";
  for (const app of list) {
    html += "<div class='box scheme'><h3>" + findScheme(app.schemeId).name + "</h3>" +
      "<p>Applied on: " + (app.appliedOn || "-") + "</p>" +
      "<p>" + t("status") + ": <span class='tag " + statusClass(app.status) + "'>" + app.status + "</span>" +
      (app.decidedOn ? " &nbsp; Decision on: " + app.decidedOn : "") + "</p>" +
      "<p>" + t("payment") + ": <span class='tag " + statusClass(app.payment) + "'>" + app.payment + "</span>" +
      (app.paidOn ? " &nbsp; Paid on: " + app.paidOn : "") + "</p></div>";
  }
  tabHtml(html);
}

function removeApplication() {
  const app = users[currentMobile].application;
  if (app && app.status === "Under verification") {
    app.status = "Withdrawn";
    app.payment = "Not applicable";
  }
  archiveApplication(users[currentMobile]);
  users[currentMobile].application = null;
  askWithdraw = false;
  saveData();
  openTab("schemes");
}

function showStatus() {
  const app = users[currentMobile].application;
  if (!app) {
    tabHtml("<div class='box'><p>You have not applied yet.</p></div>");
    return;
  }
  let actions = "";
  if (app.status === "Under verification") {
    if (askWithdraw) {
      actions = "<p class='error'>Withdraw this application? You can apply again afterwards.</p>" +
        "<button class='danger' onclick='removeApplication()'>Yes, withdraw</button>" +
        "<button onclick='askWithdraw = false; showDashboard()'>No, keep it</button>";
    } else {
      actions = "<button class='danger' onclick='askWithdraw = true; showDashboard()'>Withdraw application</button>";
    }
  }
  if (app.payment === "Paid") {
    actions = "<button onclick='removeApplication()'>Start a new application</button>";
  }

  tabHtml(
    "<div class='box'><h3>" + findScheme(app.schemeId).name + "</h3>" +
    "<p>" + t("status") + ": <span class='tag " + statusClass(app.status) + "'>" + app.status + "</span></p>" +
    "<p>" + t("payment") + ": <span class='tag " + statusClass(app.payment) + "'>" + app.payment + "</span></p>" +
    (app.paidOn ? "<p>Paid on: " + app.paidOn + "</p>" : "") +
    (app.note ? "<p>Officer note: " + app.note + "</p>" : "") +
    "<p class='sub'>The scholarship amount is sent directly to your Aadhaar-linked bank account.</p>" + actions + "</div>"
  );
}

function showOfficer() {
  let html = "<h2>" + t("officer") + "</h2>";
  if (!window.officerLoggedIn) {
    html += "<div class='box small'><p>Demo password: admin123</p>" +
      "<input id='officerPass' type='password'><p id='message' class='error'></p>" +
      "<button onclick='officerLogin()'>" + t("login") + "</button></div>";
    setPage(html);
    return;
  }

  let count = 0;
  for (const mobile in users) {
    const app = users[mobile].application;
    if (!app) continue;
    count++;
    html += "<div class='box'><b>" + users[mobile].name + "</b>: " + findScheme(app.schemeId).name +
      "<br>" + t("status") + ": <span class='tag " + statusClass(app.status) + "'>" + app.status + "</span> " +
      t("payment") + ": <span class='tag " + statusClass(app.payment) + "'>" + app.payment + "</span>" +
      "<br><input id='note" + mobile + "' placeholder='Note (needed to reject)'>";
    if (app.status === "Under verification") {
      html += "<br><button onclick=\"decide('" + mobile + "',true)\">Approve</button>" +
              "<button class='danger' onclick=\"decide('" + mobile + "',false)\">Reject</button>";
    }
    if (app.status === "Approved" && app.payment !== "Paid") {
      html += "<br><button onclick=\"finishPayment('" + mobile + "')\">Mark payment done</button>";
    }
    html += "</div>";
  }
  if (count === 0) html += "<p>No applications yet.</p>";
  html += "<p id='message' class='error'></p>";
  setPage(html);
}

function officerLogin() {
  if (getValue("officerPass") === "admin123") {
    window.officerLoggedIn = true;
    showOfficer();
  } else {
    showMessage("Wrong password.", "officerPass");
  }
}

function decide(mobile, approved) {
  const result = approved ? "Approved" : "Rejected";
  const app = users[mobile].application;
  const note = getValue("note" + mobile);
  if (result === "Rejected" && note === "") return showMessage("Write a note for the student first.", "note" + mobile);

  app.status = result;
  app.decidedOn = nowText();
  app.note = note;
  app.payment = (result === "Approved") ? "Pending" : "Not applicable";
  saveData();
  showOfficer();
}

function finishPayment(mobile) {
  users[mobile].application.payment = "Paid";
  users[mobile].application.paidOn = nowText();
  saveData();
  showOfficer();
}

loadData();
drawPage();
