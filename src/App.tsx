import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowLeft,
  Check,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Download,
  FileText,
  FlaskConical,
  HeartPulse,
  Mail,
  Menu,
  Pill,
  Printer,
  RefreshCw,
  Save,
  Search,
  ShieldCheck,
  Stethoscope,
  UserRound,
  X
} from "lucide-react";
import { Language, Patient, patients, sectionNames } from "./data";

type Screen = "search" | "overview" | "generation" | "review" | "approval";
type TabName = "Diagnosis" | "Doctor Notes" | "Nursing Notes" | "Lab Results" | "Medications" | "Procedures";

const tabs: TabName[] = ["Diagnosis", "Doctor Notes", "Nursing Notes", "Lab Results", "Medications", "Procedures"];
const generationSteps = [
  "Demographics Retrieved",
  "Diagnoses Retrieved",
  "Doctor Notes Retrieved",
  "Nursing Notes Retrieved",
  "Lab Results Retrieved",
  "Medications Retrieved"
];

function App() {
  const [screen, setScreen] = useState<Screen>("search");
  const [selectedPatient, setSelectedPatient] = useState<Patient>(patients[0]);
  const [language, setLanguage] = useState<Language>("English");
  const [searchMode, setSearchMode] = useState("Patient ID");
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const filteredPatients = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return patients;
    return patients.filter((patient) => {
      if (searchMode === "Patient Name") return patient.name.toLowerCase().includes(term);
      if (searchMode === "Mobile Number") return patient.mobile.toLowerCase().includes(term);
      return patient.id.toLowerCase().includes(term);
    });
  }, [query, searchMode]);

  const navigate = (next: Screen) => {
    setScreen(next);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const choosePatient = (patient: Patient) => {
    setSelectedPatient(patient);
    navigate("overview");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-hospital-600 text-white shadow-soft">
            <FileText size={22} />
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-lg font-semibold tracking-normal text-slate-950 sm:text-xl">
              AI Discharge Summary Assistant
            </h1>
            <p className="hidden text-sm text-slate-500 sm:block">MongoDB-replicated HIS data to clinician-reviewed summaries</p>
          </div>
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-slate-600 md:hidden"
            onClick={() => setMobileOpen((value) => !value)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="hidden items-center gap-2 md:flex">
            <TopNav current={screen} onNavigate={navigate} />
            <LanguageSelect language={language} setLanguage={setLanguage} />
          </div>
        </div>
        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
            <TopNav current={screen} onNavigate={navigate} vertical />
            <div className="mt-3">
              <LanguageSelect language={language} setLanguage={setLanguage} full />
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-7xl px-4 py-5 sm:px-6">
        <DashboardMetrics />
        <div className="page-enter mt-5">
          {screen === "search" && (
            <PatientSearch
              query={query}
              searchMode={searchMode}
              patients={filteredPatients}
              setQuery={setQuery}
              setSearchMode={setSearchMode}
              onSelect={choosePatient}
            />
          )}
          {screen === "overview" && (
            <PatientOverview patient={selectedPatient} onGenerate={() => navigate("generation")} onBack={() => navigate("search")} />
          )}
          {screen === "generation" && <AiGeneration onDone={() => navigate("review")} patient={selectedPatient} />}
          {screen === "review" && (
            <SummaryReview
              patient={selectedPatient}
              language={language}
              setLanguage={setLanguage}
              onBack={() => navigate("overview")}
              onContinue={() => navigate("approval")}
            />
          )}
          {screen === "approval" && (
            <ApprovalDistribution patient={selectedPatient} onBack={() => navigate("review")} />
          )}
        </div>
      </main>
    </div>
  );
}

function TopNav({ current, onNavigate, vertical = false }: { current: Screen; onNavigate: (screen: Screen) => void; vertical?: boolean }) {
  const navItems: { label: string; screen: Screen }[] = [
    { label: "Search", screen: "search" },
    { label: "Overview", screen: "overview" },
    { label: "Review", screen: "review" },
    { label: "Approval", screen: "approval" }
  ];

  return (
    <nav className={vertical ? "grid gap-2" : "flex items-center gap-1"}>
      {navItems.map((item) => (
        <button
          key={item.screen}
          onClick={() => onNavigate(item.screen)}
          className={`rounded-md px-3 py-2 text-sm font-medium transition ${
            current === item.screen
              ? "bg-hospital-50 text-hospital-800"
              : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
          }`}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
}

function LanguageSelect({
  language,
  setLanguage,
  full = false
}: {
  language: Language;
  setLanguage: (language: Language) => void;
  full?: boolean;
}) {
  return (
    <select
      className={`h-10 rounded-md border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 outline-none focus:border-hospital-500 focus:ring-2 focus:ring-hospital-100 ${
        full ? "w-full" : "w-36"
      }`}
      value={language}
      onChange={(event) => setLanguage(event.target.value as Language)}
      aria-label="Language selector"
    >
      <option>English</option>
      <option>Tamil</option>
      <option>Sinhala</option>
    </select>
  );
}

function DashboardMetrics() {
  const metrics = [
    { label: "Patients Today", value: "128", icon: UserRound },
    { label: "Discharges Today", value: "34", icon: ClipboardCheck },
    { label: "AI Summaries Generated", value: "29", icon: FileText },
    { label: "Average Time Saved", value: "24 min", icon: Clock }
  ];
  return (
    <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-label="Dashboard metrics">
      {metrics.map(({ label, value, icon: Icon }) => (
        <div key={label} className="rounded-lg border border-slate-200 bg-white p-4 shadow-soft">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-slate-500">{label}</p>
              <p className="mt-1 text-2xl font-semibold text-slate-950">{value}</p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-hospital-50 text-hospital-700">
              <Icon size={21} />
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

function PatientSearch({
  query,
  searchMode,
  patients,
  setQuery,
  setSearchMode,
  onSelect
}: {
  query: string;
  searchMode: string;
  patients: Patient[];
  setQuery: (query: string) => void;
  setSearchMode: (mode: string) => void;
  onSelect: (patient: Patient) => void;
}) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white shadow-soft">
      <div className="border-b border-slate-200 p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-950">Patient Search</h2>
            <p className="mt-1 text-sm text-slate-500">Find replicated HIS records by identifier, name, or contact number.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-[180px_1fr_auto] lg:w-[680px]">
            <select
              className="h-11 rounded-md border border-slate-200 bg-white px-3 text-sm outline-none focus:border-hospital-500 focus:ring-2 focus:ring-hospital-100"
              value={searchMode}
              onChange={(event) => setSearchMode(event.target.value)}
            >
              <option>Patient ID</option>
              <option>Patient Name</option>
              <option>Mobile Number</option>
            </select>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-3 text-slate-400" size={18} />
              <input
                className="h-11 w-full rounded-md border border-slate-200 pl-10 pr-3 text-sm outline-none focus:border-hospital-500 focus:ring-2 focus:ring-hospital-100"
                placeholder={`Search by ${searchMode.toLowerCase()}`}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
            <button className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-hospital-600 px-5 text-sm font-semibold text-white shadow-soft transition hover:bg-hospital-700">
              <Search size={17} />
              Search
            </button>
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-5 py-3 font-semibold">Patient ID</th>
              <th className="px-5 py-3 font-semibold">Name</th>
              <th className="px-5 py-3 font-semibold">Age</th>
              <th className="px-5 py-3 font-semibold">Ward</th>
              <th className="px-5 py-3 font-semibold">Clinical Track</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {patients.map((patient) => (
              <tr
                key={patient.id}
                onClick={() => onSelect(patient)}
                className="cursor-pointer transition hover:bg-hospital-50/70"
                tabIndex={0}
              >
                <td className="px-5 py-4 font-semibold text-hospital-800">{patient.id}</td>
                <td className="px-5 py-4 text-slate-900">{patient.name}</td>
                <td className="px-5 py-4 text-slate-700">{patient.age}</td>
                <td className="px-5 py-4 text-slate-700">{patient.ward}</td>
                <td className="px-5 py-4">
                  <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">{patient.condition}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function PatientOverview({ patient, onGenerate, onBack }: { patient: Patient; onGenerate: () => void; onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<TabName>("Diagnosis");
  return (
    <section className="grid gap-5 lg:grid-cols-[1fr_340px]">
      <div className="space-y-5">
        <button onClick={onBack} className="inline-flex items-center gap-2 text-sm font-medium text-hospital-700">
          <ArrowLeft size={17} />
          Back to search
        </button>
        <PatientInfoCard patient={patient} />
        <div className="rounded-lg border border-slate-200 bg-white shadow-soft">
          <div className="overflow-x-auto border-b border-slate-200">
            <div className="flex min-w-max gap-1 p-2">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-md px-3 py-2 text-sm font-semibold transition ${
                    activeTab === tab ? "bg-hospital-600 text-white" : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
          <div className="p-5">
            <TabContent patient={patient} tab={activeTab} />
          </div>
        </div>
      </div>
      <aside className="space-y-5">
        <ClinicalTimeline patient={patient} />
        <button
          onClick={onGenerate}
          className="flex w-full items-center justify-center gap-2 rounded-md bg-hospital-600 px-5 py-4 text-base font-semibold text-white shadow-soft transition hover:bg-hospital-700"
        >
          <Activity size={20} />
          Generate Discharge Summary
        </button>
      </aside>
    </section>
  );
}

function PatientInfoCard({ patient }: { patient: Patient }) {
  const info = [
    ["Name", patient.name],
    ["Patient ID", patient.id],
    ["Age", String(patient.age)],
    ["Gender", patient.gender],
    ["Admission Date", patient.admissionDate],
    ["Consultant", patient.consultant]
  ];
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-md bg-hospital-50 text-hospital-700">
          <Stethoscope size={22} />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-slate-950">Patient Information</h2>
          <p className="text-sm text-slate-500">{patient.ward} · {patient.condition}</p>
        </div>
      </div>
      <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {info.map(([label, value]) => (
          <div key={label} className="rounded-md bg-slate-50 p-3">
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function TabContent({ patient, tab }: { patient: Patient; tab: TabName }) {
  if (tab === "Lab Results") {
    return (
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="py-2 font-semibold">Test</th>
              <th className="py-2 font-semibold">Result</th>
              <th className="py-2 font-semibold">Reference</th>
              <th className="py-2 font-semibold">Flag</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {patient.labResults.map((lab) => (
              <tr key={lab.test}>
                <td className="py-3 font-medium text-slate-900">{lab.test}</td>
                <td className="py-3 text-slate-700">{lab.result}</td>
                <td className="py-3 text-slate-500">{lab.reference}</td>
                <td className="py-3">
                  {lab.flag ? <span className="rounded-md bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-700">{lab.flag}</span> : "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (tab === "Medications") {
    return (
      <div className="grid gap-3 md:grid-cols-2">
        {patient.medications.map((med) => (
          <div key={`${med.drug}-${med.dose}`} className="rounded-md border border-slate-200 p-4">
            <div className="flex items-start gap-3">
              <Pill className="mt-0.5 text-hospital-700" size={19} />
              <div>
                <p className="font-semibold text-slate-950">{med.drug}</p>
                <p className="text-sm text-slate-600">{med.dose} · {med.route} · {med.frequency}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  const map: Record<Exclude<TabName, "Lab Results" | "Medications">, string[]> = {
    Diagnosis: patient.diagnosis,
    "Doctor Notes": patient.doctorNotes,
    "Nursing Notes": patient.nursingNotes,
    Procedures: patient.procedures
  };
  const Icon = tab === "Diagnosis" ? HeartPulse : tab === "Procedures" ? FlaskConical : FileText;

  return (
    <div className="space-y-3">
      {map[tab].map((item, index) => (
        <div key={item} className="flex gap-3 rounded-md border border-slate-200 p-4">
          <Icon className="mt-0.5 shrink-0 text-hospital-700" size={19} />
          <p className="text-sm leading-6 text-slate-700">
            <span className="font-semibold text-slate-950">{index + 1}. </span>
            {item}
          </p>
        </div>
      ))}
    </div>
  );
}

function ClinicalTimeline({ patient }: { patient: Patient }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
      <div className="mb-4 flex items-center gap-2">
        <Clock className="text-hospital-700" size={20} />
        <h2 className="text-lg font-semibold text-slate-950">Clinical Timeline</h2>
      </div>
      <ol className="space-y-4">
        {patient.timeline.map((event, index) => (
          <li key={event} className="relative pl-7">
            {index < patient.timeline.length - 1 && <span className="absolute left-[7px] top-5 h-full w-px bg-slate-200" />}
            <span className="absolute left-0 top-1 h-3.5 w-3.5 rounded-full border-2 border-hospital-600 bg-white" />
            <p className="text-sm leading-6 text-slate-700">{event}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function AiGeneration({ onDone, patient }: { onDone: () => void; patient: Patient }) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const interval = window.setInterval(() => {
      setProgress((value) => Math.min(100, value + 10));
    }, 280);
    const timeout = window.setTimeout(onDone, 3000);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
    };
  }, [onDone]);

  const completed = Math.floor((progress / 100) * generationSteps.length);
  return (
    <section className="mx-auto max-w-3xl rounded-lg border border-slate-200 bg-white p-6 shadow-soft">
      <div className="text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-lg bg-hospital-50 text-hospital-700">
          <Activity size={28} />
        </div>
        <h2 className="mt-4 text-2xl font-semibold text-slate-950">Generating AI Discharge Summary</h2>
        <p className="mt-2 text-sm text-slate-500">Retrieving replicated clinical data for {patient.name}</p>
      </div>
      <div className="mt-6 h-3 overflow-hidden rounded-full bg-slate-100">
        <div className="progress-shimmer h-full rounded-full bg-hospital-600 transition-all duration-300" style={{ width: `${progress}%` }} />
      </div>
      <p className="mt-2 text-right text-sm font-semibold text-hospital-800">{progress}%</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {generationSteps.map((step, index) => (
          <div key={step} className="flex items-center gap-3 rounded-md border border-slate-200 p-3">
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full ${
                index < completed ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-400"
              }`}
            >
              {index < completed ? <Check size={16} /> : <Clock size={15} />}
            </span>
            <span className="text-sm font-medium text-slate-700">{step}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function SummaryReview({
  patient,
  language,
  setLanguage,
  onBack,
  onContinue
}: {
  patient: Patient;
  language: Language;
  setLanguage: (language: Language) => void;
  onBack: () => void;
  onContinue: () => void;
}) {
  const [draft, setDraft] = useState(patient.summary[language]);
  const [sourceSection, setSourceSection] = useState<string | null>(null);

  useEffect(() => {
    setDraft(patient.summary[language]);
  }, [language, patient]);

  const regenerate = (section: string) => {
    setDraft((current) => ({
      ...current,
      [section]: `${patient.summary[language][section]}`
    }));
  };

  return (
    <section className="relative">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button onClick={onBack} className="inline-flex items-center gap-2 text-sm font-medium text-hospital-700">
          <ArrowLeft size={17} />
          Back to overview
        </button>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <LanguageSelect language={language} setLanguage={setLanguage} full />
          <button
            onClick={onContinue}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-hospital-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-hospital-700"
          >
            Continue to Approval
            <ChevronRight size={17} />
          </button>
        </div>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white shadow-soft">
        <div className="border-b border-slate-200 p-5">
          <h2 className="text-xl font-semibold text-slate-950">Summary Review</h2>
          <p className="mt-1 text-sm text-slate-500">Generated summary for {patient.name}. Sections are editable before approval.</p>
        </div>
        <div className="grid gap-4 p-5">
          {sectionNames.map((section) => (
            <article key={section} className="rounded-lg border border-slate-200 bg-white">
              <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="font-semibold text-slate-950">{section}</h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => regenerate(section)}
                    className="inline-flex items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <RefreshCw size={14} />
                    Regenerate Section
                  </button>
                  <button
                    onClick={() => setSourceSection(section)}
                    className="inline-flex items-center gap-2 rounded-md border border-hospital-200 px-3 py-2 text-xs font-semibold text-hospital-800 hover:bg-hospital-50"
                  >
                    <FileText size={14} />
                    Show Source
                  </button>
                </div>
              </div>
              <textarea
                className="min-h-28 w-full resize-y rounded-b-lg border-0 p-4 text-sm leading-6 text-slate-700 outline-none focus:ring-2 focus:ring-inset focus:ring-hospital-200"
                value={draft[section]}
                onChange={(event) => setDraft((current) => ({ ...current, [section]: event.target.value }))}
              />
            </article>
          ))}
        </div>
        <div className="flex flex-col gap-3 border-t border-slate-200 p-5 sm:flex-row sm:justify-end">
          <button className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
            <Save size={17} />
            Save Draft
          </button>
          <button
            onClick={onContinue}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-hospital-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-hospital-700"
          >
            <ShieldCheck size={17} />
            Ready for Approval
          </button>
        </div>
      </div>
      {sourceSection && <SourceDrawer patient={patient} section={sourceSection} onClose={() => setSourceSection(null)} />}
    </section>
  );
}

function SourceDrawer({ patient, section, onClose }: { patient: Patient; section: string; onClose: () => void }) {
  const source =
    patient.sources[section] ??
    patient.doctorNotes[0] ??
    "Source note unavailable in the mock dataset for this generated section.";

  return (
    <div className="fixed inset-0 z-40 bg-slate-950/30" role="dialog" aria-modal="true">
      <div className="ml-auto flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 p-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-hospital-700">Source evidence</p>
            <h3 className="mt-1 text-lg font-semibold text-slate-950">{section}</h3>
          </div>
          <button onClick={onClose} className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-slate-600" aria-label="Close source drawer">
            <X size={18} />
          </button>
        </div>
        <div className="space-y-4 overflow-y-auto p-5">
          <div className="rounded-lg border border-hospital-100 bg-hospital-50 p-4">
            <p className="text-sm font-semibold text-hospital-900">Exact note used</p>
            <p className="mt-2 text-sm leading-6 text-slate-700">"{source}"</p>
          </div>
          <div className="rounded-lg border border-slate-200 p-4">
            <p className="text-sm font-semibold text-slate-950">Clinical provenance</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">Replicated from HIS to MongoDB · Doctor and nursing notes · {patient.admissionDate}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ApprovalDistribution({ patient, onBack }: { patient: Patient; onBack: () => void }) {
  const [approved, setApproved] = useState(false);
  const [options, setOptions] = useState({
    email: true,
    whatsapp: true,
    print: false,
    download: true
  });
  const generatedTime = "09 Jun 2026, 10:30 AM";

  return (
    <section className="space-y-5">
      <button onClick={onBack} className="inline-flex items-center gap-2 text-sm font-medium text-hospital-700">
        <ArrowLeft size={17} />
        Back to review
      </button>
      <div className="grid gap-5 lg:grid-cols-[1fr_380px]">
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-500">Summary Status</p>
              <div className="mt-2 inline-flex items-center gap-2 rounded-md bg-hospital-50 px-3 py-2 text-sm font-semibold text-hospital-800">
                <Activity size={16} />
                {approved ? "Approved by clinician" : "Generated by AI"}
              </div>
            </div>
            <button
              onClick={() => setApproved(true)}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              <ShieldCheck size={18} />
              Approve Summary
            </button>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-md bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Generated Time</p>
              <p className="mt-1 font-semibold text-slate-950">{generatedTime}</p>
            </div>
            <div className="rounded-md bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Reviewed By</p>
              <p className="mt-1 font-semibold text-slate-950">Dr. Ananya Rao</p>
            </div>
          </div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
          <h2 className="text-lg font-semibold text-slate-950">Distribution Options</h2>
          <div className="mt-4 grid gap-3">
            <CheckOption label="Email Patient" checked={options.email} onChange={(value) => setOptions((current) => ({ ...current, email: value }))} />
            <CheckOption label="WhatsApp Patient" checked={options.whatsapp} onChange={(value) => setOptions((current) => ({ ...current, whatsapp: value }))} />
            <CheckOption label="Print Copy" checked={options.print} onChange={(value) => setOptions((current) => ({ ...current, print: value }))} />
            <CheckOption label="Download PDF" checked={options.download} onChange={(value) => setOptions((current) => ({ ...current, download: value }))} />
          </div>
          <div className="mt-5 grid gap-3">
            <label className="text-sm font-semibold text-slate-700">
              Email Address
              <input className="mt-1 h-11 w-full rounded-md border border-slate-200 px-3 font-normal outline-none focus:border-hospital-500 focus:ring-2 focus:ring-hospital-100" value={patient.email} readOnly />
            </label>
            <label className="text-sm font-semibold text-slate-700">
              Mobile Number
              <input className="mt-1 h-11 w-full rounded-md border border-slate-200 px-3 font-normal outline-none focus:border-hospital-500 focus:ring-2 focus:ring-hospital-100" value={patient.mobile} readOnly />
            </label>
          </div>
          <div className="mt-5 grid gap-2 sm:grid-cols-3">
            <button className="inline-flex items-center justify-center gap-2 rounded-md bg-hospital-600 px-3 py-2.5 text-sm font-semibold text-white hover:bg-hospital-700">
              <Mail size={16} />
              Send
            </button>
            <button className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-200 px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
              <Printer size={16} />
              Print
            </button>
            <button className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-200 px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
              <Download size={16} />
              PDF
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function CheckOption({ label, checked, onChange }: { label: string; checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <label className="flex items-center gap-3 rounded-md border border-slate-200 p-3 text-sm font-medium text-slate-700">
      <input
        type="checkbox"
        className="h-4 w-4 rounded border-slate-300 text-hospital-600 focus:ring-hospital-500"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      {label}
    </label>
  );
}

export default App;
