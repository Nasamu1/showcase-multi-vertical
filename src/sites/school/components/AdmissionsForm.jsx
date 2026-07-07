import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import GlassCard from "../../../shared/components/GlassCard.jsx";
import GlowButton from "../../../shared/reactbits/GlowButton.jsx";
import { useToast } from "../../../shared/components/Toast.jsx";
import { submitToWebhook } from "../../../shared/lib/webhook.js";
import { gradeLevels, startTerms } from "../data.js";

const steps = ["Student", "Guardian", "Review"];

/**
 * Apply Now — multi-step admissions form.
 * Intended n8n workflow: Webhook (/school-admission) → Google Sheets (append
 * applicant row to the admissions register) → Gmail (send application-received
 * email to the guardian) → WhatsApp Cloud API (alert the admissions officer).
 */
export default function AdmissionsForm() {
  const toast = useToast();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    studentName: "",
    dateOfBirth: "",
    gradeLevel: "",
    currentSchool: "",
    guardianName: "",
    guardianEmail: "",
    guardianPhone: "",
    startTerm: "Fall 2026",
    notes: "",
  });

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const stepValid =
    step === 0
      ? form.studentName && form.dateOfBirth && form.gradeLevel
      : step === 1
        ? form.guardianName && form.guardianEmail && form.guardianPhone
        : true;

  const onSubmit = async () => {
    setLoading(true);
    try {
      await submitToWebhook("/school-admission", form);
      toast("Application received! Check your inbox for confirmation.");
      setForm({
        studentName: "", dateOfBirth: "", gradeLevel: "", currentSchool: "",
        guardianName: "", guardianEmail: "", guardianPhone: "",
        startTerm: "Fall 2026", notes: "",
      });
      setStep(0);
    } catch {
      toast("Submission failed — please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <GlassCard className="p-6 sm:p-10">
      <h3 className="font-display text-2xl font-bold sm:text-3xl">Apply now</h3>
      <p className="mt-1 text-sm text-ink-300">Three short steps — around two minutes.</p>

      {/* Step indicator */}
      <div className="mt-8 flex items-center gap-3">
        {steps.map((s, i) => (
          <div key={s} className="flex flex-1 items-center gap-3">
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                i <= step ? "bg-school-500 text-ink-950" : "bg-white/5 text-ink-300"
              }`}
            >
              {i + 1}
            </span>
            <span className={`hidden text-xs font-semibold uppercase tracking-wider sm:block ${i <= step ? "text-school-300" : "text-ink-300"}`}>
              {s}
            </span>
            {i < steps.length - 1 && <span className={`h-px flex-1 ${i < step ? "bg-school-500" : "bg-white/10"}`} />}
          </div>
        ))}
      </div>

      <div className="mt-8 min-h-[16rem]">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -32 }}
            transition={{ duration: 0.3 }}
          >
            {step === 0 && (
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="label-sm" htmlFor="ad-student">Student's full name</label>
                  <input id="ad-student" value={form.studentName} onChange={set("studentName")} className="input-glass" placeholder="Avery Johnson" />
                </div>
                <div>
                  <label className="label-sm" htmlFor="ad-dob">Date of birth</label>
                  <input id="ad-dob" type="date" value={form.dateOfBirth} onChange={set("dateOfBirth")} className="input-glass" />
                </div>
                <div>
                  <label className="label-sm" htmlFor="ad-grade">Applying for</label>
                  <select id="ad-grade" value={form.gradeLevel} onChange={set("gradeLevel")} className="input-glass">
                    <option value="" disabled>Select level…</option>
                    {gradeLevels.map((g) => (
                      <option key={g} value={g} className="bg-ink-900">{g}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="label-sm" htmlFor="ad-current">Current school (optional)</label>
                  <input id="ad-current" value={form.currentSchool} onChange={set("currentSchool")} className="input-glass" placeholder="Current school name" />
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="label-sm" htmlFor="ad-guardian">Parent / guardian name</label>
                  <input id="ad-guardian" value={form.guardianName} onChange={set("guardianName")} className="input-glass" placeholder="Sarah Johnson" />
                </div>
                <div>
                  <label className="label-sm" htmlFor="ad-email">Email</label>
                  <input id="ad-email" type="email" value={form.guardianEmail} onChange={set("guardianEmail")} className="input-glass" placeholder="sarah@example.com" />
                </div>
                <div>
                  <label className="label-sm" htmlFor="ad-phone">Phone</label>
                  <input id="ad-phone" value={form.guardianPhone} onChange={set("guardianPhone")} className="input-glass" placeholder="(303) 555-0117" />
                </div>
                <div className="sm:col-span-2">
                  <label className="label-sm" htmlFor="ad-term">Preferred start term</label>
                  <select id="ad-term" value={form.startTerm} onChange={set("startTerm")} className="input-glass">
                    {startTerms.map((t) => (
                      <option key={t} value={t} className="bg-ink-900">{t}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <dl className="grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
                  {[
                    ["Student", form.studentName],
                    ["Date of birth", form.dateOfBirth],
                    ["Applying for", form.gradeLevel],
                    ["Current school", form.currentSchool || "—"],
                    ["Guardian", form.guardianName],
                    ["Email", form.guardianEmail],
                    ["Phone", form.guardianPhone],
                    ["Start term", form.startTerm],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 border-b border-white/5 pb-2">
                      <dt className="text-ink-300">{k}</dt>
                      <dd className="text-right font-medium">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-5">
                  <label className="label-sm" htmlFor="ad-notes">Anything else we should know? (optional)</label>
                  <textarea id="ad-notes" rows={3} value={form.notes} onChange={set("notes")} className="input-glass" placeholder="Learning needs, scholarships, siblings at the school…" />
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          className={`text-sm font-semibold text-ink-300 transition hover:text-ink-100 ${step === 0 ? "invisible" : ""}`}
        >
          ← Back
        </button>
        {step < steps.length - 1 ? (
          <GlowButton type="button" disabled={!stepValid} onClick={() => setStep((s) => s + 1)}>
            Continue →
          </GlowButton>
        ) : (
          <GlowButton type="button" disabled={loading} onClick={onSubmit}>
            {loading ? "Submitting…" : "Submit application"}
          </GlowButton>
        )}
      </div>
    </GlassCard>
  );
}
