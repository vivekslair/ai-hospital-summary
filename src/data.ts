export type Language = "English" | "Tamil" | "Sinhala";

export type Patient = {
  id: string;
  name: string;
  age: number;
  ward: string;
  gender: string;
  mobile: string;
  email: string;
  admissionDate: string;
  consultant: string;
  condition: "Pneumonia" | "Diabetes" | "Cardiac";
  diagnosis: string[];
  doctorNotes: string[];
  nursingNotes: string[];
  labResults: { test: string; result: string; reference: string; flag?: string }[];
  medications: { drug: string; dose: string; route: string; frequency: string }[];
  procedures: string[];
  timeline: string[];
  summary: Record<Language, Record<string, string>>;
  sources: Record<string, string>;
};

export const patients: Patient[] = [
  {
    id: "P100234",
    name: "John Mathew",
    age: 62,
    ward: "Ward 5",
    gender: "Male",
    mobile: "+91 98765 43210",
    email: "john.mathew@example.com",
    admissionDate: "12 Jan 2026",
    consultant: "Dr. Ananya Rao, Pulmonology",
    condition: "Pneumonia",
    diagnosis: [
      "Community-acquired right lower lobe pneumonia",
      "Type 2 diabetes mellitus under treatment",
      "Mild dehydration at admission, corrected"
    ],
    doctorNotes: [
      "Patient admitted with fever, productive cough, pleuritic chest discomfort, and oxygen saturation of 91% on room air.",
      "Chest X-ray showed right lower zone consolidation. Started on IV Ceftriaxone and Azithromycin with oxygen support.",
      "Fever settled by day 3. Cough reduced and oxygen saturation improved to 97% on room air."
    ],
    nursingNotes: [
      "Monitored vitals every 4 hours. Temperature peaks reduced after antibiotics.",
      "Encouraged oral fluids, breathing exercises, and incentive spirometry.",
      "Patient ambulant, tolerating oral diet, and clinically stable before discharge."
    ],
    labResults: [
      { test: "WBC Count", result: "14,200 cells/mm3", reference: "4,000-11,000", flag: "High" },
      { test: "CRP", result: "62 mg/L", reference: "< 5", flag: "High" },
      { test: "Creatinine", result: "0.9 mg/dL", reference: "0.6-1.2" },
      { test: "HbA1c", result: "7.4%", reference: "< 7", flag: "High" }
    ],
    medications: [
      { drug: "Ceftriaxone", dose: "1 g", route: "IV", frequency: "BD for 5 days" },
      { drug: "Azithromycin", dose: "500 mg", route: "Oral", frequency: "OD for 3 days" },
      { drug: "Paracetamol", dose: "650 mg", route: "Oral", frequency: "TDS as needed" },
      { drug: "Metformin", dose: "500 mg", route: "Oral", frequency: "BD" }
    ],
    procedures: ["Chest X-ray", "Sputum culture collection", "Nebulization and incentive spirometry"],
    timeline: [
      "12 Jan: Admitted with fever and productive cough",
      "13 Jan: Blood tests and chest X-ray performed",
      "14 Jan: Started IV antibiotics and oxygen support",
      "15 Jan: Improved clinically with resolving fever",
      "16 Jan: Planned discharge with oral medications"
    ],
    summary: {
      English: {
        "Final Diagnosis": "Community-acquired right lower lobe pneumonia with controlled type 2 diabetes mellitus.",
        "Admission History": "John Mathew was admitted with fever, productive cough, pleuritic chest discomfort, and mild hypoxia.",
        "Hospital Course": "Patient admitted with fever and productive cough. Started on IV Ceftriaxone and Azithromycin. Symptoms improved over the admission period, oxygen support was discontinued, and vitals remained stable.",
        "Procedures Performed": "Chest X-ray, sputum culture collection, nebulization, and incentive spirometry were performed.",
        "Significant Investigations": "Chest X-ray showed right lower zone consolidation. WBC and CRP were elevated initially and improved clinically with treatment.",
        "Discharge Condition": "Afebrile, ambulant, tolerating oral diet, oxygen saturation 97% on room air, and clinically stable.",
        "Discharge Medications": "Continue oral antibiotics as prescribed, Metformin 500 mg twice daily, and Paracetamol 650 mg as needed for fever or pain.",
        "Follow-up Instructions": "Review in pulmonology outpatient clinic after 7 days. Return immediately for breathlessness, persistent fever, chest pain, or worsening cough."
      },
      Tamil: {
        "Final Diagnosis": "சமூகத்தில் ஏற்பட்ட வலது கீழ் நுரையீரல் நிமோனியா மற்றும் கட்டுப்பாட்டில் உள்ள டைப் 2 நீரிழிவு.",
        "Admission History": "ஜான் மேத்யூ காய்ச்சல், சளியுடன் இருமல், மார்பு வலி மற்றும் லேசான ஆக்சிஜன் குறைவுடன் அனுமதிக்கப்பட்டார்.",
        "Hospital Course": "IV செஃப்ட்ரியாக்சோன் மற்றும் அசித்ரோமைசின் தொடங்கப்பட்டது. அறிகுறிகள் மேம்பட்டு, ஆக்சிஜன் ஆதரவு நிறுத்தப்பட்டது.",
        "Procedures Performed": "மார்பு எக்ஸ்-ரே, சளி கல்சர், நெபுலைசேஷன் மற்றும் சுவாச பயிற்சி செய்யப்பட்டன.",
        "Significant Investigations": "மார்பு எக்ஸ்-ரே வலது கீழ் பகுதி கான்சாலிடேஷன் காட்டியது. WBC மற்றும் CRP ஆரம்பத்தில் உயர்ந்திருந்தன.",
        "Discharge Condition": "காய்ச்சல் இல்லை, நடக்க முடியும், வாய்வழி உணவு சகித்துக்கொள்கிறார், அறை காற்றில் ஆக்சிஜன் 97%.",
        "Discharge Medications": "குறிப்பிட்ட வாய்வழி ஆன்டிபயாட்டிக், மெட்ஃபார்மின் 500 mg தினமும் இருமுறை, பாராசிட்டமால் தேவைக்கு.",
        "Follow-up Instructions": "7 நாட்களில் நுரையீரல் வெளிநோயாளர் பிரிவில் பரிசோதனை. மூச்சுத்திணறல் அல்லது நீடித்த காய்ச்சல் இருந்தால் உடனே வரவும்."
      },
      Sinhala: {
        "Final Diagnosis": "ප්‍රජාවෙන් ඇති වූ දකුණු පහළ පෙනහළු නියුමෝනියාව සහ පාලනය වූ වර්ග 2 දියවැඩියාව.",
        "Admission History": "ජෝන් මැතිව් උණ, කഫ සහිත කැස්ස, පපුවේ වේදනාව සහ සැහැල්ලු ඔක්සිජන් අඩුවීම සමඟ ඇතුළත් විය.",
        "Hospital Course": "IV Ceftriaxone සහ Azithromycin ආරම්භ කරන ලදී. රෝග ලක්ෂණ සුව වී ඔක්සිජන් සහාය නවතා දැමීය.",
        "Procedures Performed": "Chest X-ray, sputum culture, nebulization සහ breathing exercises සිදු කරන ලදී.",
        "Significant Investigations": "Chest X-ray හි දකුණු පහළ consolidation පෙන්වීය. WBC සහ CRP මුලදී ඉහළ විය.",
        "Discharge Condition": "උණ නැත, ඇවිදීමට හැකිය, oral diet හොඳින් ගනී, room air oxygen saturation 97%.",
        "Discharge Medications": "නියමිත oral antibiotics, Metformin 500 mg දිනකට දෙවරක්, අවශ්‍ය විට Paracetamol.",
        "Follow-up Instructions": "දින 7කින් pulmonology clinic වෙත පැමිණෙන්න. හුස්ම ගැනීමේ අපහසුතාවක් හෝ උණක් ඇත්නම් වහා පැමිණෙන්න."
      }
    },
    sources: {
      "Hospital Course": "Patient admitted with fever and productive cough. Started on IV Ceftriaxone. Symptoms improved over admission period.",
      "Admission History": "Patient admitted with fever, productive cough, pleuritic chest discomfort, and oxygen saturation of 91% on room air.",
      "Significant Investigations": "Chest X-ray showed right lower zone consolidation. WBC count was 14,200 and CRP was 62 mg/L."
    }
  },
  {
    id: "P100235",
    name: "Suresh Kumar",
    age: 54,
    ward: "ICU",
    gender: "Male",
    mobile: "+91 99887 66554",
    email: "suresh.kumar@example.com",
    admissionDate: "08 Feb 2026",
    consultant: "Dr. Meera Iyer, Endocrinology",
    condition: "Diabetes",
    diagnosis: ["Diabetic ketoacidosis, resolved", "Type 2 diabetes mellitus", "Acute kidney injury, resolved"],
    doctorNotes: [
      "Presented with vomiting, abdominal pain, dehydration, and random blood glucose of 486 mg/dL.",
      "Managed in ICU with insulin infusion, IV fluids, potassium correction, and close metabolic monitoring.",
      "Acidosis resolved, renal function normalized, and patient transitioned to subcutaneous insulin."
    ],
    nursingNotes: [
      "Hourly glucose monitoring performed during insulin infusion.",
      "Fluid balance chart maintained. Patient educated on insulin technique and hypoglycemia symptoms.",
      "Stable vitals and tolerating diabetic diet before transfer from ICU."
    ],
    labResults: [
      { test: "Random Glucose", result: "486 mg/dL", reference: "80-140", flag: "High" },
      { test: "HbA1c", result: "10.2%", reference: "< 7", flag: "High" },
      { test: "Serum Ketones", result: "Positive", reference: "Negative", flag: "High" },
      { test: "Creatinine", result: "1.0 mg/dL", reference: "0.6-1.2" }
    ],
    medications: [
      { drug: "Insulin Glargine", dose: "18 units", route: "SC", frequency: "Night" },
      { drug: "Insulin Lispro", dose: "6 units", route: "SC", frequency: "Before meals" },
      { drug: "Pantoprazole", dose: "40 mg", route: "Oral", frequency: "OD" }
    ],
    procedures: ["IV insulin infusion protocol", "Diabetes educator session", "Dietician review"],
    timeline: [
      "08 Feb: Admitted with DKA and dehydration",
      "09 Feb: ICU insulin protocol continued",
      "10 Feb: Acidosis resolved",
      "11 Feb: Shifted to subcutaneous insulin",
      "12 Feb: Discharge education completed"
    ],
    summary: {
      English: {
        "Final Diagnosis": "Diabetic ketoacidosis secondary to uncontrolled type 2 diabetes mellitus, resolved.",
        "Admission History": "Suresh Kumar presented with vomiting, abdominal pain, dehydration, and severe hyperglycemia.",
        "Hospital Course": "He was managed in ICU with insulin infusion, IV fluids, electrolyte correction, and close glucose monitoring. Acidosis resolved and he was transitioned to subcutaneous insulin.",
        "Procedures Performed": "Insulin infusion protocol, frequent glucose monitoring, diabetes education, and dietician review were completed.",
        "Significant Investigations": "Random glucose was 486 mg/dL, ketones were positive, HbA1c was 10.2%, and renal function improved to baseline.",
        "Discharge Condition": "Clinically stable, hydrated, tolerating diabetic diet, and confident with insulin administration.",
        "Discharge Medications": "Insulin Glargine 18 units nightly and Insulin Lispro 6 units before meals with glucose monitoring.",
        "Follow-up Instructions": "Review with endocrinology in 5 days. Maintain glucose log and return for vomiting, confusion, or low sugar symptoms."
      },
      Tamil: {
        "Final Diagnosis": "கட்டுப்பாடில்லாத டைப் 2 நீரிழிவால் ஏற்பட்ட DKA, தற்போது சரியாகியுள்ளது.",
        "Admission History": "சுரேஷ் குமார் வாந்தி, வயிற்று வலி, நீரிழப்பு மற்றும் அதிக சர்க்கரையுடன் வந்தார்.",
        "Hospital Course": "ICUவில் insulin infusion, IV fluids மற்றும் electrolyte correction வழங்கப்பட்டது. Acidosis சரியாகி SC insulinக்கு மாற்றப்பட்டது.",
        "Procedures Performed": "Insulin protocol, glucose monitoring, diabetes education மற்றும் dietician review முடிக்கப்பட்டன.",
        "Significant Investigations": "Random glucose 486 mg/dL, ketones positive, HbA1c 10.2%. சிறுநீரக செயல்பாடு மேம்பட்டது.",
        "Discharge Condition": "நிலைமை ஸ்திரம், diabetic diet ஏற்கிறார், insulin செலுத்தும் முறையை புரிந்துள்ளார்.",
        "Discharge Medications": "Insulin Glargine 18 units இரவில், Insulin Lispro 6 units உணவுக்கு முன்.",
        "Follow-up Instructions": "5 நாட்களில் endocrinology follow-up. glucose log வைத்திருக்கவும்."
      },
      Sinhala: {
        "Final Diagnosis": "පාලනය නොවූ වර්ග 2 දියවැඩියාව නිසා ඇති වූ DKA, දැන් සුව වී ඇත.",
        "Admission History": "සුරේෂ් කුමාර් වමනය, උදර වේදනාව, dehydration සහ අධික glucose සමඟ පැමිණියේය.",
        "Hospital Course": "ICU තුළ insulin infusion, IV fluids සහ electrolyte correction ලබා දුනි. Acidosis සුව වී SC insulin වෙත මාරු විය.",
        "Procedures Performed": "Insulin protocol, glucose monitoring, diabetes education සහ dietician review සිදු කළේය.",
        "Significant Investigations": "Random glucose 486 mg/dL, ketones positive, HbA1c 10.2%. renal function යථා තත්ත්වයට පත්විය.",
        "Discharge Condition": "ස්ථාවරයි, diabetic diet ගනී, insulin administration ඉගෙනගෙන ඇත.",
        "Discharge Medications": "Insulin Glargine units 18 nightly සහ Insulin Lispro units 6 meals පෙර.",
        "Follow-up Instructions": "දින 5කින් endocrinology review. glucose log තබාගන්න."
      }
    },
    sources: {
      "Hospital Course": "Managed in ICU with insulin infusion, IV fluids, potassium correction, and close metabolic monitoring.",
      "Admission History": "Presented with vomiting, abdominal pain, dehydration, and random blood glucose of 486 mg/dL.",
      "Significant Investigations": "Random glucose 486 mg/dL, serum ketones positive, HbA1c 10.2%, creatinine normalized."
    }
  },
  {
    id: "P100236",
    name: "Mary Joseph",
    age: 45,
    ward: "General Ward",
    gender: "Female",
    mobile: "+91 91234 56780",
    email: "mary.joseph@example.com",
    admissionDate: "20 Mar 2026",
    consultant: "Dr. Vikram Shah, Cardiology",
    condition: "Cardiac",
    diagnosis: ["Unstable angina", "Hypertension", "Dyslipidemia"],
    doctorNotes: [
      "Admitted with central chest tightness radiating to left arm, relieved with nitrates.",
      "Serial troponins negative. ECG showed dynamic ST-T changes. Coronary angiogram showed non-obstructive CAD.",
      "Optimized on antiplatelet, statin, beta blocker, and antihypertensive therapy."
    ],
    nursingNotes: [
      "Chest pain score monitored and remained 0 after admission day.",
      "Patient counselled on low-salt diet, medication adherence, and warning symptoms.",
      "Ambulating independently and vitals stable before discharge."
    ],
    labResults: [
      { test: "Troponin I", result: "Negative", reference: "Negative" },
      { test: "LDL Cholesterol", result: "156 mg/dL", reference: "< 100", flag: "High" },
      { test: "Ejection Fraction", result: "58%", reference: "55-70" },
      { test: "Blood Pressure", result: "128/78 mmHg", reference: "< 130/80" }
    ],
    medications: [
      { drug: "Aspirin", dose: "75 mg", route: "Oral", frequency: "OD" },
      { drug: "Atorvastatin", dose: "40 mg", route: "Oral", frequency: "Night" },
      { drug: "Metoprolol", dose: "25 mg", route: "Oral", frequency: "BD" },
      { drug: "Nitroglycerin", dose: "0.5 mg", route: "Sublingual", frequency: "As needed" }
    ],
    procedures: ["Serial ECG monitoring", "Echocardiography", "Coronary angiography"],
    timeline: [
      "20 Mar: Admitted with chest pain",
      "21 Mar: ECG and troponin monitoring completed",
      "22 Mar: Coronary angiography performed",
      "23 Mar: Cardiac medications optimized",
      "24 Mar: Discharge planned after counselling"
    ],
    summary: {
      English: {
        "Final Diagnosis": "Unstable angina with hypertension and dyslipidemia.",
        "Admission History": "Mary Joseph was admitted with central chest tightness radiating to the left arm and relieved with nitrates.",
        "Hospital Course": "Serial troponins remained negative. ECG changes were monitored and angiography showed non-obstructive coronary artery disease. Medications were optimized.",
        "Procedures Performed": "Serial ECG monitoring, echocardiography, and coronary angiography were performed.",
        "Significant Investigations": "Troponin was negative, LDL was elevated at 156 mg/dL, and ejection fraction was preserved at 58%.",
        "Discharge Condition": "Pain-free, hemodynamically stable, ambulant, and counselled regarding cardiac warning symptoms.",
        "Discharge Medications": "Aspirin 75 mg once daily, Atorvastatin 40 mg at night, Metoprolol 25 mg twice daily, and Nitroglycerin as needed.",
        "Follow-up Instructions": "Cardiology review in 1 week. Seek emergency care for recurrent chest pain, sweating, breathlessness, or fainting."
      },
      Tamil: {
        "Final Diagnosis": "Hypertension மற்றும் dyslipidemia உடன் unstable angina.",
        "Admission History": "மேரி ஜோசப் இடது கைக்கு பரவும் மார்பு இறுக்கத்துடன் அனுமதிக்கப்பட்டார்; nitrates மூலம் நிவாரணம் கிடைத்தது.",
        "Hospital Course": "Troponin negative. ECG மாற்றங்கள் கண்காணிக்கப்பட்டன. Angiography non-obstructive CAD காட்டியது. மருந்துகள் சரிசெய்யப்பட்டன.",
        "Procedures Performed": "Serial ECG, echocardiography மற்றும் coronary angiography செய்யப்பட்டன.",
        "Significant Investigations": "Troponin negative, LDL 156 mg/dL, EF 58%.",
        "Discharge Condition": "வலி இல்லை, hemodynamically stable, நடக்க முடியும், cardiac warning signs பற்றி ஆலோசனை வழங்கப்பட்டது.",
        "Discharge Medications": "Aspirin 75 mg OD, Atorvastatin 40 mg night, Metoprolol 25 mg BD, Nitroglycerin தேவைக்கு.",
        "Follow-up Instructions": "1 வாரத்தில் cardiology review. மார்பு வலி அல்லது மூச்சுத்திணறல் இருந்தால் அவசரமாக வரவும்."
      },
      Sinhala: {
        "Final Diagnosis": "Hypertension සහ dyslipidemia සමඟ unstable angina.",
        "Admission History": "මේරි ජෝසප් left arm වෙත පැතිරෙන chest tightness සමඟ ඇතුළත් වූ අතර nitrates වලින් සුව විය.",
        "Hospital Course": "Troponins negative. ECG changes නිරීක්ෂණය කළ අතර angiography non-obstructive CAD පෙන්වීය. medications optimized විය.",
        "Procedures Performed": "Serial ECG monitoring, echocardiography සහ coronary angiography සිදු කරන ලදී.",
        "Significant Investigations": "Troponin negative, LDL 156 mg/dL, EF 58%.",
        "Discharge Condition": "Chest pain නැත, stable, ambulant, cardiac warning symptoms ගැන උපදෙස් දී ඇත.",
        "Discharge Medications": "Aspirin 75 mg daily, Atorvastatin 40 mg night, Metoprolol 25 mg twice daily, Nitroglycerin අවශ්‍ය විට.",
        "Follow-up Instructions": "සතියකින් cardiology review. නැවත chest pain ඇත්නම් emergency care ලබාගන්න."
      }
    },
    sources: {
      "Hospital Course": "Serial troponins negative. ECG showed dynamic ST-T changes. Coronary angiogram showed non-obstructive CAD.",
      "Admission History": "Admitted with central chest tightness radiating to left arm, relieved with nitrates.",
      "Significant Investigations": "Troponin negative, LDL cholesterol 156 mg/dL, echocardiography showed ejection fraction 58%."
    }
  }
];

export const sectionNames = [
  "Final Diagnosis",
  "Admission History",
  "Hospital Course",
  "Procedures Performed",
  "Significant Investigations",
  "Discharge Condition",
  "Discharge Medications",
  "Follow-up Instructions"
] as const;
