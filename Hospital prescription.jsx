import { useState, useRef } from "react";

// ── DATA ────────────────────────────────────────────────────────────────────
const HOSPITAL = {
  name: "City General Hospital",
  tagline: "Multi-Specialty Centre of Excellence",
  address: "14 Hospital Road, Chennai – 600010",
  phone: "+91 44 2800 0000",
  emergency: "+91 44 2800 9999",
  email: "info@citygeneralhospital.in",
  website: "www.citygeneralhospital.in",
  logo: "🏥",
};

const DEPARTMENTS = [
  { id: "gen", label: "General Medicine", color: "#0ea5e9", icon: "🩺" },
  { id: "cardio", label: "Cardiology", color: "#ef4444", icon: "❤️" },
  { id: "neuro", label: "Neurology", color: "#8b5cf6", icon: "🧠" },
  { id: "ortho", label: "Orthopaedics", color: "#f97316", icon: "🦴" },
  { id: "gastro", label: "Gastroenterology", color: "#10b981", icon: "🫁" },
  { id: "pulmo", label: "Pulmonology", color: "#06b6d4", icon: "🫀" },
  { id: "endo", label: "Endocrinology", color: "#f59e0b", icon: "⚗️" },
  { id: "nephro", label: "Nephrology", color: "#6366f1", icon: "🧬" },
  { id: "onco", label: "Oncology", color: "#ec4899", icon: "🔬" },
  { id: "peds", label: "Paediatrics", color: "#84cc16", icon: "👶" },
  { id: "gyne", label: "Obstetrics & Gynaecology", color: "#fb7185", icon: "🌸" },
  { id: "derma", label: "Dermatology", color: "#a78bfa", icon: "✨" },
];

const DOCTORS = {
  gen: [{ name: "Dr. Ravi Kumar", qual: "MBBS, MD (Gen. Med)", reg: "MCI-10021" }],
  cardio: [{ name: "Dr. Priya Sharma", qual: "MBBS, DM (Cardiology)", reg: "MCI-20045" }, { name: "Dr. Arun Nair", qual: "MBBS, MD, DM (Cardiology)", reg: "MCI-20088" }],
  neuro: [{ name: "Dr. Meena Iyer", qual: "MBBS, DM (Neurology)", reg: "MCI-30012" }],
  ortho: [{ name: "Dr. Suresh Pillai", qual: "MBBS, MS (Ortho)", reg: "MCI-40033" }],
  gastro: [{ name: "Dr. Kavitha Reddy", qual: "MBBS, DM (Gastro)", reg: "MCI-50019" }],
  pulmo: [{ name: "Dr. Anand Raj", qual: "MBBS, MD (Pulmo)", reg: "MCI-60027" }],
  endo: [{ name: "Dr. Sunita Bose", qual: "MBBS, DM (Endo)", reg: "MCI-70041" }],
  nephro: [{ name: "Dr. Vikram Sinha", qual: "MBBS, DM (Nephro)", reg: "MCI-80015" }],
  onco: [{ name: "Dr. Lalitha Mohan", qual: "MBBS, MD, DM (Onco)", reg: "MCI-90032" }],
  peds: [{ name: "Dr. Deepa Nambiar", qual: "MBBS, MD (Paeds)", reg: "MCI-11022" }],
  gyne: [{ name: "Dr. Usha Venkat", qual: "MBBS, MS (OBG)", reg: "MCI-12034" }],
  derma: [{ name: "Dr. Sanjay Das", qual: "MBBS, MD (Derma)", reg: "MCI-13018" }],
};

const FREQ = ["Once daily", "Twice daily", "Thrice daily", "Four times daily", "Every 6 hours", "Every 8 hours", "Every 12 hours", "At bedtime", "Before meals", "After meals", "As needed (SOS)"];
const DURATION = ["1 day", "3 days", "5 days", "7 days", "10 days", "14 days", "1 month", "2 months", "3 months", "6 months", "Ongoing"];
const ROUTES = ["Oral", "IV", "IM", "SC", "Topical", "Inhalation", "Sublingual", "Transdermal", "Rectal", "Nasal"];
const MEDICINE_LIST = ["Amoxicillin","Azithromycin","Ciprofloxacin","Doxycycline","Metronidazole","Ceftriaxone","Piperacillin-Tazobactam","Vancomycin","Meropenem","Metformin","Glipizide","Insulin Glargine","Insulin Regular","Atorvastatin","Rosuvastatin","Lisinopril","Amlodipine","Metoprolol","Losartan","Furosemide","Spironolactone","Digoxin","Warfarin","Aspirin","Clopidogrel","Heparin","Enoxaparin","Omeprazole","Pantoprazole","Ondansetron","Metoclopramide","Paracetamol","Ibuprofen","Morphine","Tramadol","Fentanyl","Dexamethasone","Prednisolone","Hydrocortisone","Salbutamol","Ipratropium","Montelukast","Cetirizine","Phenytoin","Levetiracetam","Valproate","Haloperidol","Olanzapine","Sertraline"];
const BLOOD_GROUPS = ["A+", "A−", "B+", "B−", "AB+", "AB−", "O+", "O−", "Unknown"];

// ── HELPERS ──────────────────────────────────────────────────────────────────
const uid = () => Math.random().toString(36).slice(2, 8).toUpperCase();

const s = (base, extra = {}) => ({ ...base, ...extra });

// ── STYLES ───────────────────────────────────────────────────────────────────
const COLORS = {
  bg: "#f0f4f8",
  surface: "#ffffff",
  border: "#dce6f0",
  text: "#0f2744",
  muted: "#5e7a96",
  accent: "#0a6fc4",
  accentLight: "#e8f3fd",
};

const inp = {
  width: "100%", padding: "9px 13px", border: `1.5px solid ${COLORS.border}`,
  borderRadius: 8, fontSize: 13, color: COLORS.text, background: "#fafcff",
  fontFamily: "inherit", outline: "none", boxSizing: "border-box", height: 38,
};
const lbl = {
  fontSize: 10, fontWeight: 700, color: COLORS.muted, textTransform: "uppercase",
  letterSpacing: "0.08em", display: "block", marginBottom: 5,
};
const card = {
  background: COLORS.surface, borderRadius: 14, border: `1px solid ${COLORS.border}`,
  padding: "22px 26px", marginBottom: 18, boxShadow: "0 2px 10px rgba(10,60,120,0.055)",
};
const sectionTitle = {
  fontFamily: "'Playfair Display', serif", fontWeight: 700, color: COLORS.text,
  fontSize: 15, marginBottom: 16, display: "flex", alignItems: "center", gap: 8,
};

// ── SUB-COMPONENTS ───────────────────────────────────────────────────────────
function Field({ label, children }) {
  return <div><label style={lbl}>{label}</label>{children}</div>;
}

function TextInput({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <Field label={label}>
      <input type={type} value={value} onChange={e => onChange(e.target.value)}
        placeholder={placeholder} style={inp}
        onFocus={e => { e.target.style.borderColor = COLORS.accent; e.target.style.background = "#fff"; e.target.style.boxShadow = "0 0 0 3px rgba(10,111,196,0.12)"; }}
        onBlur={e => { e.target.style.borderColor = COLORS.border; e.target.style.background = "#fafcff"; e.target.style.boxShadow = "none"; }}
      />
    </Field>
  );
}

function SelectInput({ label, value, onChange, options, placeholder }) {
  return (
    <Field label={label}>
      <select value={value} onChange={e => onChange(e.target.value)} style={inp}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map(o => typeof o === "string" ? <option key={o}>{o}</option> : <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </Field>
  );
}

function MedRow({ med, i, onChange, onRemove, accent }) {
  const [sugg, setSugg] = useState(false);
  const matches = MEDICINE_LIST.filter(m => m.toLowerCase().includes(med.name.toLowerCase()) && med.name.length >= 2).slice(0, 8);

  return (
    <div style={{ background: "#fafcff", border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "12px 14px", marginBottom: 10, position: "relative" }}>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1.5fr 1fr 1fr auto", gap: 10, alignItems: "end" }}>
        {/* Medicine name */}
        <div style={{ position: "relative" }}>
          <label style={lbl}>Medicine {i + 1}</label>
          <input value={med.name} onChange={e => { onChange(i, "name", e.target.value); setSugg(true); }}
            onBlur={() => setTimeout(() => setSugg(false), 160)}
            placeholder="Search medicine…" style={inp}
            onFocus={e => { e.target.style.borderColor = accent; setSugg(true); }}
          />
          {sugg && matches.length > 0 && (
            <div style={{ position: "absolute", top: "100%", left: 0, right: 0, zIndex: 200, background: "#fff", border: `1.5px solid ${accent}`, borderRadius: 8, boxShadow: "0 10px 30px rgba(0,0,0,0.13)", overflow: "hidden", marginTop: 2 }}>
              {matches.map(m => (
                <div key={m} onMouseDown={() => { onChange(i, "name", m); setSugg(false); }}
                  style={{ padding: "9px 14px", fontSize: 13, cursor: "pointer", color: COLORS.text, borderBottom: `1px solid ${COLORS.border}` }}
                  onMouseEnter={e => e.currentTarget.style.background = COLORS.accentLight}
                  onMouseLeave={e => e.currentTarget.style.background = "#fff"}
                >{m}</div>
              ))}
            </div>
          )}
        </div>
        <div><label style={lbl}>Dosage</label><input value={med.dosage} onChange={e => onChange(i, "dosage", e.target.value)} placeholder="e.g. 500mg" style={inp} /></div>
        <div><label style={lbl}>Frequency</label>
          <select value={med.freq} onChange={e => onChange(i, "freq", e.target.value)} style={inp}>
            <option value="">— select —</option>
            {FREQ.map(f => <option key={f}>{f}</option>)}
          </select>
        </div>
        <div><label style={lbl}>Duration</label>
          <select value={med.dur} onChange={e => onChange(i, "dur", e.target.value)} style={inp}>
            <option value="">— select —</option>
            {DURATION.map(d => <option key={d}>{d}</option>)}
          </select>
        </div>
        <div><label style={lbl}>Route</label>
          <select value={med.route} onChange={e => onChange(i, "route", e.target.value)} style={inp}>
            {ROUTES.map(r => <option key={r}>{r}</option>)}
          </select>
        </div>
        <button onClick={() => onRemove(i)} title="Remove" style={{ alignSelf: "flex-end", width: 34, height: 34, borderRadius: 8, border: "none", background: "#fef2f2", color: "#dc2626", cursor: "pointer", fontSize: 16, fontWeight: 700, flexShrink: 0 }}>×</button>
      </div>
      {/* Notes for this medicine */}
      <div style={{ marginTop: 8 }}>
        <input value={med.note} onChange={e => onChange(i, "note", e.target.value)} placeholder="Special instructions for this medicine (optional)" style={{ ...inp, fontSize: 12, color: COLORS.muted }} />
      </div>
    </div>
  );
}

// ── PRINT STYLES ─────────────────────────────────────────────────────────────
const PRINT_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Lato:wght@300;400;700&display=swap');
* { box-sizing: border-box; }
body { margin: 0; background: #f0f4f8; font-family: 'Lato', sans-serif; color: #0f2744; }
input:focus, select:focus, textarea:focus { outline: none; }
@media print {
  @page { size: A4; margin: 0; }
  body * { visibility: hidden !important; }
  #RX_PRINT, #RX_PRINT * { visibility: visible !important; }
  #RX_PRINT { position: fixed !important; inset: 0; width: 210mm; min-height: 297mm; padding: 0 !important; box-shadow: none !important; border: none !important; border-radius: 0 !important; }
}
`;

// ── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [step, setStep] = useState("dept"); // dept | form | preview
  const [dept, setDept] = useState(null);
  const [doctorIdx, setDoctorIdx] = useState(0);
  const [editDoctor, setEditDoctor] = useState(false);
  const [customDoctor, setCustomDoctor] = useState(null);

  const [patient, setPatient] = useState({ name: "", age: "", dob: "", gender: "", blood: "", phone: "", address: "", weight: "", height: "", allergies: "", uhid: "UH-" + uid() });
  const [visit, setVisit] = useState({ date: new Date().toISOString().split("T")[0], ward: "", bed: "", bp: "", pulse: "", temp: "", spo2: "", rr: "", complaint: "", diagnosis: "", icd: "", notes: "", followup: "", labOrders: "", imaging: "" });
  const [meds, setMeds] = useState([{ name: "", dosage: "", freq: "", dur: "", route: "Oral", note: "" }]);
  const [rxNo] = useState("RX-" + uid());

  const deptData = DEPARTMENTS.find(d => d.id === dept);
  const accent = deptData?.color || COLORS.accent;
  const doctors = dept ? DOCTORS[dept] : [];
  const activeDoc = customDoctor || (doctors[doctorIdx] || {});

  const upP = (f, v) => setPatient(p => ({ ...p, [f]: v }));
  const upV = (f, v) => setVisit(vt => ({ ...vt, [f]: v }));
  const upD = (f, v) => setCustomDoctor(d => ({ ...(d || activeDoc), [f]: v }));
  const addMed = () => setMeds(m => [...m, { name: "", dosage: "", freq: "", dur: "", route: "Oral", note: "" }]);
  const removeMed = i => setMeds(m => m.filter((_, idx) => idx !== i));
  const updateMed = (i, f, v) => setMeds(m => m.map((x, idx) => idx === i ? { ...x, [f]: v } : x));

  // ── STEP 1: DEPARTMENT SELECTION ──────────────────────────────────────────
  if (step === "dept") return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(160deg, #0a2540 0%, #0e3a6e 60%, #1a5496 100%)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 20px" }}>
      <style>{PRINT_CSS}</style>
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>{HOSPITAL.logo}</div>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, color: "#fff", marginBottom: 6 }}>{HOSPITAL.name}</div>
        <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 14, letterSpacing: 2, textTransform: "uppercase" }}>{HOSPITAL.tagline}</div>
      </div>
      <div style={{ background: "rgba(255,255,255,0.05)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 20, padding: "32px 36px", maxWidth: 800, width: "100%" }}>
        <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 13, textAlign: "center", marginBottom: 24, letterSpacing: 1, textTransform: "uppercase", fontWeight: 700 }}>Select Department</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
          {DEPARTMENTS.map(d => (
            <button key={d.id} onClick={() => { setDept(d.id); setDoctorIdx(0); setCustomDoctor(null); setStep("form"); }}
              style={{
                background: "rgba(255,255,255,0.06)", border: "1.5px solid rgba(255,255,255,0.1)",
                borderRadius: 12, padding: "16px 12px", cursor: "pointer", transition: "all 0.2s",
                display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
              }}
              onMouseEnter={e => { e.currentTarget.style.background = d.color + "33"; e.currentTarget.style.borderColor = d.color; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.transform = "none"; }}
            >
              <span style={{ fontSize: 26 }}>{d.icon}</span>
              <span style={{ color: "#fff", fontSize: 12, fontWeight: 600, textAlign: "center", lineHeight: 1.3 }}>{d.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  // ── STEP 2: FORM ──────────────────────────────────────────────────────────
  if (step === "form") return (
    <div style={{ minHeight: "100vh", background: COLORS.bg, fontFamily: "'Lato', sans-serif" }}>
      <style>{PRINT_CSS}</style>

      {/* Top Bar */}
      <div style={{ background: `linear-gradient(135deg, #0a2540, ${accent})`, padding: "14px 32px", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 4px 20px rgba(0,0,0,0.2)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <button onClick={() => setStep("dept")} style={{ background: "rgba(255,255,255,0.15)", border: "none", color: "#fff", padding: "6px 14px", borderRadius: 8, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>← Dept</button>
          <div style={{ width: 1, height: 30, background: "rgba(255,255,255,0.2)" }} />
          <span style={{ fontSize: 20 }}>{deptData?.icon}</span>
          <div>
            <div style={{ color: "#fff", fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 16 }}>{HOSPITAL.name}</div>
            <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 11 }}>{deptData?.label} · {rxNo}</div>
          </div>
        </div>
        <button onClick={() => setStep("preview")} style={{ background: "#fff", border: "none", color: "#0a2540", padding: "10px 24px", borderRadius: 10, cursor: "pointer", fontSize: 13, fontWeight: 700, letterSpacing: 0.3 }}>
          Preview & Print →
        </button>
      </div>

      <div style={{ maxWidth: 980, margin: "0 auto", padding: "28px 20px" }}>

        {/* Doctor Card */}
        <div style={{ ...card, borderLeft: `4px solid ${accent}` }}>
          <div style={{ ...sectionTitle }}>
            <span style={{ fontSize: 18 }}>{deptData?.icon}</span> Consulting Doctor — {deptData?.label}
            <button onClick={() => setEditDoctor(!editDoctor)} style={{ marginLeft: "auto", background: COLORS.accentLight, border: "none", color: COLORS.accent, padding: "5px 14px", borderRadius: 8, cursor: "pointer", fontSize: 12, fontWeight: 700 }}>
              {editDoctor ? "✓ Done" : "✏️ Edit"}
            </button>
          </div>

          {!editDoctor ? (
            <div style={{ display: "flex", gap: 32, alignItems: "flex-start" }}>
              {/* Doctor selector tabs */}
              {doctors.length > 1 && (
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {doctors.map((d, i) => (
                    <button key={i} onClick={() => { setDoctorIdx(i); setCustomDoctor(null); }}
                      style={{ padding: "7px 16px", borderRadius: 10, border: `1.5px solid ${i === doctorIdx && !customDoctor ? accent : COLORS.border}`, background: i === doctorIdx && !customDoctor ? accent : "#fff", color: i === doctorIdx && !customDoctor ? "#fff" : COLORS.text, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>
                      {d.name}
                    </button>
                  ))}
                </div>
              )}
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 18, color: COLORS.text }}>{activeDoc.name}</div>
                <div style={{ color: accent, fontSize: 13, marginTop: 2 }}>{activeDoc.qual}</div>
                <div style={{ color: COLORS.muted, fontSize: 12 }}>Reg. No: {activeDoc.reg}</div>
              </div>
              <div style={{ marginLeft: "auto", textAlign: "right" }}>
                <div style={{ fontWeight: 700, color: COLORS.text, fontSize: 13 }}>{HOSPITAL.name}</div>
                <div style={{ color: COLORS.muted, fontSize: 12 }}>{deptData?.label}</div>
                <div style={{ color: COLORS.muted, fontSize: 12 }}>{HOSPITAL.address}</div>
              </div>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              {[["name", "Doctor Name"], ["qual", "Qualification"], ["reg", "Registration No."]].map(([f, l]) => (
                <TextInput key={f} label={l} value={(customDoctor || activeDoc)[f] || ""} onChange={v => upD(f, v)} />
              ))}
            </div>
          )}
        </div>

        {/* Patient Details */}
        <div style={card}>
          <div style={sectionTitle}>👤 Patient Details</div>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr", gap: 12, marginBottom: 12 }}>
            <TextInput label="Full Name *" value={patient.name} onChange={v => upP("name", v)} placeholder="Patient's full name" />
            <TextInput label="UHID" value={patient.uhid} onChange={v => upP("uhid", v)} />
            <TextInput label="Age" value={patient.age} onChange={v => upP("age", v)} placeholder="e.g. 45" />
            <Field label="Gender">
              <select value={patient.gender} onChange={e => upP("gender", e.target.value)} style={inp}>
                <option value="">— select —</option>
                {["Male", "Female", "Other", "Prefer not to say"].map(g => <option key={g}>{g}</option>)}
              </select>
            </Field>
            <TextInput label="Date of Birth" value={patient.dob} onChange={v => upP("dob", v)} type="date" />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr 1fr 1fr", gap: 12 }}>
            <SelectInput label="Blood Group" value={patient.blood} onChange={v => upP("blood", v)} options={BLOOD_GROUPS} placeholder="—" />
            <TextInput label="Weight (kg)" value={patient.weight} onChange={v => upP("weight", v)} />
            <TextInput label="Height (cm)" value={patient.height} onChange={v => upP("height", v)} />
            <TextInput label="Phone" value={patient.phone} onChange={v => upP("phone", v)} />
            <div style={{ gridColumn: "span 2" }}><TextInput label="Address" value={patient.address} onChange={v => upP("address", v)} /></div>
          </div>
          {patient.allergies !== undefined && (
            <div style={{ marginTop: 12 }}>
              <TextInput label="⚠️ Known Allergies / Adverse Reactions" value={patient.allergies} onChange={v => upP("allergies", v)} placeholder="e.g. Penicillin, NSAIDs, Sulphonamides" />
            </div>
          )}
        </div>

        {/* Vitals */}
        <div style={card}>
          <div style={sectionTitle}>📊 Vitals & Ward Info</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 12, marginBottom: 12 }}>
            <TextInput label="Visit Date" value={visit.date} onChange={v => upV("date", v)} type="date" />
            <TextInput label="BP (mmHg)" value={visit.bp} onChange={v => upV("bp", v)} placeholder="120/80" />
            <TextInput label="Pulse (bpm)" value={visit.pulse} onChange={v => upV("pulse", v)} placeholder="72" />
            <TextInput label="Temp (°F)" value={visit.temp} onChange={v => upV("temp", v)} placeholder="98.6" />
            <TextInput label="SpO₂ (%)" value={visit.spo2} onChange={v => upV("spo2", v)} placeholder="99" />
            <TextInput label="RR (/min)" value={visit.rr} onChange={v => upV("rr", v)} placeholder="18" />
            <TextInput label="Ward / Room" value={visit.ward} onChange={v => upV("ward", v)} placeholder="Ward 4B" />
          </div>
        </div>

        {/* Diagnosis */}
        <div style={card}>
          <div style={sectionTitle}>🔍 Diagnosis & Chief Complaint</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
            <Field label="Chief Complaint / Presenting Symptoms">
              <textarea value={visit.complaint} onChange={e => upV("complaint", e.target.value)} rows={3} placeholder="Patient's primary complaints…" style={{ ...inp, height: "auto", resize: "vertical" }} />
            </Field>
            <Field label="Diagnosis / Clinical Impression">
              <textarea value={visit.diagnosis} onChange={e => upV("diagnosis", e.target.value)} rows={3} placeholder="Clinical diagnosis…" style={{ ...inp, height: "auto", resize: "vertical" }} />
            </Field>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
            <TextInput label="ICD-10 Code" value={visit.icd} onChange={v => upV("icd", v)} placeholder="e.g. J18.9" />
            <TextInput label="Lab / Investigation Orders" value={visit.labOrders} onChange={v => upV("labOrders", v)} placeholder="CBC, LFT, RFT…" />
            <TextInput label="Imaging Orders" value={visit.imaging} onChange={v => upV("imaging", v)} placeholder="X-Ray, CT, MRI…" />
          </div>
        </div>

        {/* Medications */}
        <div style={card}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div style={sectionTitle}>💊 Prescription (℞)</div>
            <button onClick={addMed} style={{ background: accent + "18", border: `1.5px dashed ${accent}`, color: accent, padding: "8px 18px", borderRadius: 10, cursor: "pointer", fontSize: 12, fontWeight: 700 }}>+ Add Medicine</button>
          </div>
          {meds.map((m, i) => <MedRow key={i} med={m} i={i} onChange={updateMed} onRemove={removeMed} accent={accent} />)}
        </div>

        {/* Notes & Follow-up */}
        <div style={card}>
          <div style={sectionTitle}>📋 Instructions & Follow-up</div>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 12 }}>
            <Field label="Advice / Special Instructions">
              <textarea value={visit.notes} onChange={e => upV("notes", e.target.value)} rows={3} placeholder="Dietary advice, activity restrictions, wound care, lifestyle instructions…" style={{ ...inp, height: "auto", resize: "vertical" }} />
            </Field>
            <TextInput label="Next Follow-up Date" value={visit.followup} onChange={v => upV("followup", v)} type="date" />
          </div>
        </div>

      </div>
    </div>
  );

  // ── STEP 3: PREVIEW / PRINT ───────────────────────────────────────────────
  const filledMeds = meds.filter(m => m.name.trim());

  return (
    <div style={{ minHeight: "100vh", background: COLORS.bg, fontFamily: "'Lato', sans-serif" }}>
      <style>{PRINT_CSS}</style>

      {/* Toolbar */}
      <div style={{ background: "#0a2540", padding: "14px 32px", display: "flex", justifyContent: "space-between", alignItems: "center" }} className="no-print">
        <button onClick={() => setStep("form")} style={{ background: "rgba(255,255,255,0.12)", border: "none", color: "#fff", padding: "8px 18px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>← Edit Prescription</button>
        <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 13 }}>Preview — {rxNo}</div>
        <button onClick={() => window.print()} style={{ background: `linear-gradient(135deg, ${accent}, #0a6fc4)`, border: "none", color: "#fff", padding: "10px 28px", borderRadius: 10, cursor: "pointer", fontSize: 13, fontWeight: 700, boxShadow: `0 4px 16px ${accent}55` }}>
          🖨️ Print / Save as PDF
        </button>
      </div>

      {/* A4 Prescription */}
      <div style={{ maxWidth: 800, margin: "30px auto", padding: "0 20px 60px" }}>
        <div id="RX_PRINT" style={{ background: "#fff", borderRadius: 12, boxShadow: "0 8px 40px rgba(0,0,0,0.12)", overflow: "hidden", border: "1px solid #dce6f0" }}>

          {/* Hospital Header */}
          <div style={{ background: `linear-gradient(135deg, #0a2540 0%, ${accent} 100%)`, padding: "28px 36px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
              <div style={{ fontSize: 42, lineHeight: 1 }}>{HOSPITAL.logo}</div>
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", color: "#fff", fontSize: 22, fontWeight: 700 }}>{HOSPITAL.name}</div>
                <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 12, letterSpacing: 1.5, textTransform: "uppercase", marginTop: 3 }}>{HOSPITAL.tagline}</div>
                <div style={{ marginTop: 10, display: "inline-block", background: accent + "99", border: `1px solid ${accent}`, borderRadius: 6, padding: "3px 12px" }}>
                  <span style={{ color: "#fff", fontSize: 11, fontWeight: 700 }}>{deptData?.icon} {deptData?.label}</span>
                </div>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 12, lineHeight: 1.8 }}>
                <div>{HOSPITAL.address}</div>
                <div>📞 {HOSPITAL.phone}</div>
                <div>🚨 Emergency: {HOSPITAL.emergency}</div>
                <div>🌐 {HOSPITAL.website}</div>
              </div>
            </div>
          </div>

          {/* Rx Meta Bar */}
          <div style={{ background: "#f0f4f8", borderBottom: "1px solid #dce6f0", padding: "8px 36px", display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: 12, color: COLORS.muted }}><strong style={{ color: COLORS.text }}>Rx No:</strong> {rxNo}</span>
            <span style={{ fontSize: 12, color: COLORS.muted }}><strong style={{ color: COLORS.text }}>Date:</strong> {visit.date}</span>
            <span style={{ fontSize: 12, color: COLORS.muted }}><strong style={{ color: COLORS.text }}>UHID:</strong> {patient.uhid}</span>
            {visit.ward && <span style={{ fontSize: 12, color: COLORS.muted }}><strong style={{ color: COLORS.text }}>Ward:</strong> {visit.ward}</span>}
          </div>

          <div style={{ padding: "28px 36px" }}>

            {/* Doctor + Patient two-column */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 24 }}>
              {/* Doctor */}
              <div style={{ background: COLORS.accentLight, borderRadius: 12, padding: "16px 20px", border: `1px solid ${accent}33` }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: accent, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Consulting Physician</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 17, color: COLORS.text }}>{activeDoc.name}</div>
                <div style={{ fontSize: 13, color: accent, marginTop: 2 }}>{activeDoc.qual}</div>
                <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 2 }}>Reg. No: {activeDoc.reg}</div>
              </div>
              {/* Patient */}
              <div style={{ background: "#f8fbff", borderRadius: 12, padding: "16px 20px", border: "1px solid #dce6f0" }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: COLORS.muted, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Patient Information</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 17, color: COLORS.text }}>{patient.name || "—"}</div>
                <div style={{ display: "flex", gap: 16, marginTop: 4, flexWrap: "wrap" }}>
                  {[["Age", patient.age], ["Gender", patient.gender], ["DOB", patient.dob], ["Blood", patient.blood], ["Wt", patient.weight ? patient.weight + " kg" : ""]].filter(([, v]) => v).map(([k, v]) => (
                    <span key={k} style={{ fontSize: 12, color: COLORS.muted }}><strong style={{ color: COLORS.text }}>{k}:</strong> {v}</span>
                  ))}
                </div>
                {patient.phone && <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 4 }}>📞 {patient.phone}</div>}
              </div>
            </div>

            {/* Allergies banner */}
            {patient.allergies && (
              <div style={{ background: "#fef2f2", border: "1.5px solid #fca5a5", borderRadius: 10, padding: "10px 18px", marginBottom: 18, display: "flex", gap: 10, alignItems: "center" }}>
                <span style={{ fontSize: 18 }}>⚠️</span>
                <div><span style={{ fontSize: 11, fontWeight: 700, color: "#991b1b", textTransform: "uppercase", letterSpacing: 1 }}>Allergy Alert: </span><span style={{ fontSize: 13, color: "#7f1d1d" }}>{patient.allergies}</span></div>
              </div>
            )}

            {/* Vitals */}
            {(visit.bp || visit.pulse || visit.temp || visit.spo2 || visit.rr) && (
              <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
                {[["BP", visit.bp, "mmHg", "🩸"], ["Pulse", visit.pulse, "bpm", "💓"], ["Temp", visit.temp, "°F", "🌡️"], ["SpO₂", visit.spo2, "%", "💨"], ["RR", visit.rr, "/min", "🫁"]].filter(([, v]) => v).map(([l, v, u, ic]) => (
                  <div key={l} style={{ background: "#f0f4f8", border: "1px solid #dce6f0", borderRadius: 10, padding: "8px 16px", textAlign: "center", minWidth: 72 }}>
                    <div style={{ fontSize: 16 }}>{ic}</div>
                    <div style={{ fontSize: 10, color: COLORS.muted, textTransform: "uppercase", letterSpacing: 1 }}>{l}</div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: COLORS.text }}>{v}<span style={{ fontSize: 9, fontWeight: 400 }}> {u}</span></div>
                  </div>
                ))}
              </div>
            )}

            {/* Complaint + Diagnosis */}
            {visit.complaint && (
              <div style={{ marginBottom: 12 }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: COLORS.muted, textTransform: "uppercase", letterSpacing: 1 }}>Chief Complaint: </span>
                <span style={{ fontSize: 14, color: COLORS.text }}>{visit.complaint}</span>
              </div>
            )}
            {visit.diagnosis && (
              <div style={{ background: "#fffbeb", border: "1.5px solid #fcd34d", borderRadius: 10, padding: "10px 18px", marginBottom: 20 }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: "#92400e", textTransform: "uppercase", letterSpacing: 1 }}>Diagnosis: </span>
                <span style={{ fontSize: 14, color: COLORS.text, fontWeight: 600 }}>{visit.diagnosis}</span>
                {visit.icd && <span style={{ fontSize: 12, color: COLORS.muted, marginLeft: 12 }}>(ICD-10: {visit.icd})</span>}
              </div>
            )}

            {/* Rx */}
            <div style={{ borderTop: "2px solid #dce6f0", paddingTop: 20, marginBottom: 20 }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 40, color: accent, lineHeight: 1, marginBottom: 14 }}>℞</div>
              {filledMeds.length === 0 && <div style={{ color: COLORS.muted, fontStyle: "italic", fontSize: 14 }}>No medicines prescribed.</div>}
              {filledMeds.map((m, i) => (
                <div key={i} style={{ borderBottom: "1px dashed #dce6f0", padding: "10px 0", display: "flex", justifyContent: "space-between", gap: 20, alignItems: "flex-start" }}>
                  <div>
                    <span style={{ fontWeight: 700, color: COLORS.text, fontSize: 15 }}>{i + 1}. {m.name}</span>
                    {m.dosage && <span style={{ fontSize: 13, color: COLORS.muted, marginLeft: 8 }}>— {m.dosage}</span>}
                    {m.route && m.route !== "Oral" && <span style={{ fontSize: 11, color: accent, marginLeft: 8, background: accent + "18", borderRadius: 4, padding: "1px 6px" }}>{m.route}</span>}
                    {m.note && <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 3, fontStyle: "italic" }}>↳ {m.note}</div>}
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0, fontSize: 13, color: COLORS.muted }}>
                    {m.freq}{m.dur ? ` · ${m.dur}` : ""}
                  </div>
                </div>
              ))}
            </div>

            {/* Lab / Imaging */}
            {(visit.labOrders || visit.imaging) && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
                {visit.labOrders && <div style={{ background: "#f0fdf4", border: "1px solid #86efac", borderRadius: 10, padding: "10px 16px" }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: "#166534", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>🧪 Lab Investigations</div>
                  <div style={{ fontSize: 13, color: COLORS.text }}>{visit.labOrders}</div>
                </div>}
                {visit.imaging && <div style={{ background: "#eff6ff", border: "1px solid #93c5fd", borderRadius: 10, padding: "10px 16px" }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: "#1e40af", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>🩻 Imaging / Radiology</div>
                  <div style={{ fontSize: 13, color: COLORS.text }}>{visit.imaging}</div>
                </div>}
              </div>
            )}

            {/* Instructions */}
            {visit.notes && (
              <div style={{ background: "#f0fdf4", border: "1px solid #86efac", borderRadius: 10, padding: "12px 18px", marginBottom: 20 }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: "#166534", textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>Instructions & Advice</div>
                <div style={{ fontSize: 13, color: COLORS.text, whiteSpace: "pre-line" }}>{visit.notes}</div>
              </div>
            )}

            {visit.followup && (
              <div style={{ fontSize: 13, color: COLORS.muted, marginBottom: 30 }}>
                📅 <strong style={{ color: COLORS.text }}>Follow-up appointment:</strong> {visit.followup}
              </div>
            )}

            {/* Signature Row */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderTop: "1px solid #dce6f0", paddingTop: 24, marginTop: 20 }}>
              <div style={{ fontSize: 11, color: COLORS.muted, maxWidth: 320 }}>
                This prescription is computer-generated and valid only with the doctor's authorised signature or digital stamp.<br />
                Dispensing pharmacist: verify patient identity before dispensing.
              </div>
              <div style={{ textAlign: "center", borderTop: `1.5px solid ${COLORS.text}`, paddingTop: 10, minWidth: 220 }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: COLORS.text, fontSize: 14 }}>{activeDoc.name}</div>
                <div style={{ fontSize: 12, color: COLORS.muted }}>{activeDoc.qual}</div>
                <div style={{ fontSize: 11, color: COLORS.muted }}>Reg. No: {activeDoc.reg}</div>
                <div style={{ fontSize: 11, color: COLORS.muted }}>{deptData?.label}</div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div style={{ background: "#f0f4f8", borderTop: "1px solid #dce6f0", padding: "10px 36px", display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: 11, color: COLORS.muted }}>{HOSPITAL.phone} · {HOSPITAL.email}</span>
            <span style={{ fontSize: 11, color: COLORS.muted }}>Emergency: {HOSPITAL.emergency}</span>
          </div>
        </div>
      </div>
    </div>
  );
}