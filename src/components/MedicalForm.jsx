import { useState, useEffect } from 'react';
import { AlertTriangle, User, Heart, Phone, Trash2, Lock, ArrowRight, ArrowLeft } from 'lucide-react';
import { useLang } from '../context/LangContext';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const GENDERS = ['Male', 'Female', 'Other', 'Prefer not to say'];

const INITIAL = {
    fullName: '', age: '', gender: '', bloodGroup: '',
    allergies: '', conditions: '', medications: '', surgeries: '',
    contactName: '', contactPhone: '', doctorHospital: '',
};

export default function MedicalForm({ onSubmit }) {
    const [form, setForm] = useState(INITIAL);
    const [step, setStep] = useState(0);
    const [hasSaved, setHasSaved] = useState(false);
    const { t } = useLang();

    const STEPS = [
        { key: 'personal', label: t.personalInfo, icon: User },
        { key: 'medical', label: t.medicalInfo, icon: Heart },
        { key: 'contact', label: t.emergencyContact, icon: Phone },
    ];

    useEffect(() => {
        const saved = localStorage.getItem('emergencyProfile');
        if (saved) { try { setForm(JSON.parse(saved)); setHasSaved(true); } catch { } }
    }, []);

    const set = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

    const handleSubmit = (e) => {
        e.preventDefault();
        if (step < 2) { next(); return; }
        localStorage.setItem('emergencyProfile', JSON.stringify(form));
        onSubmit(form);
    };

    const handleDelete = () => {
        localStorage.removeItem('emergencyProfile');
        setForm(INITIAL);
        setHasSaved(false);
        setStep(0);
    };

    const canAdvance = () => {
        if (step === 0) return form.fullName && form.age && form.gender && form.bloodGroup;
        if (step === 1) return form.allergies && form.conditions && form.medications && form.surgeries;
        return true;
    };

    const next = () => { if (canAdvance() && step < 2) setStep(s => s + 1); };
    const prev = () => { if (step > 0) setStep(s => s - 1); };

    return (
        <form onSubmit={handleSubmit} className="animate-fade-in">
            {step === 0 && (
                <div className="border border-edge rounded-lg p-4 text-fg-dim text-xs leading-relaxed mb-8">
                    <div className="flex items-start gap-2.5">
                        <AlertTriangle size={14} className="text-fg-dim shrink-0 mt-0.5" />
                        <div>
                            <p className="font-medium text-fg-sec mb-0.5">{t.important}</p>
                            <p>{t.disclaimer}</p>
                        </div>
                    </div>
                </div>
            )}

            <div className="flex items-center gap-2 mb-8">
                {STEPS.map((s, i) => (
                    <div key={s.key} className="flex items-center gap-2 flex-1">
                        <div className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-semibold transition-colors duration-200 shrink-0 ${i === step ? 'bg-blue-600 text-white' : i < step ? 'bg-blue-100 text-blue-700' : 'bg-surface-alt text-fg-dim'}`}>
                            {i < step ? '✓' : i + 1}
                        </div>
                        <span className={`text-xs font-medium hidden sm:block transition-colors duration-200 ${i === step ? 'text-fg' : 'text-fg-dim'}`}>{s.label}</span>
                        {i < STEPS.length - 1 && (
                            <div className={`flex-1 h-px transition-colors duration-200 ${i < step ? 'bg-blue-300' : 'bg-edge'}`} />
                        )}
                    </div>
                ))}
            </div>

            <div className="flex items-center gap-2 mb-6">
                {(() => { const Icon = STEPS[step].icon; return <Icon size={18} className="text-accent-text" />; })()}
                <h3 className="text-base font-semibold text-fg">{STEPS[step].label}</h3>
                <span className="text-xs text-fg-dim ml-auto">{step + 1} {t.stepOf} 3</span>
            </div>

            {step === 0 && (
                <div className="space-y-4" key="personal">
                    <div>
                        <label className="form-label">{t.fullName} *</label>
                        <input name="fullName" value={form.fullName} onChange={set} required placeholder={t.fullName} className="form-input" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="form-label">{t.age} *</label>
                            <input name="age" type="number" min="0" max="150" value={form.age} onChange={set} required placeholder={t.age} className="form-input" />
                        </div>
                        <div>
                            <label className="form-label">{t.gender} *</label>
                            <select name="gender" value={form.gender} onChange={set} required className="form-input">
                                <option value="">{t.selectGender}</option>
                                {GENDERS.map(g => <option key={g} value={g}>{g}</option>)}
                            </select>
                        </div>
                    </div>
                    <div>
                        <label className="form-label">{t.bloodGroup} *</label>
                        <div className="grid grid-cols-4 gap-2">
                            {BLOOD_GROUPS.map(bg => (
                                <button key={bg} type="button" onClick={() => setForm(p => ({ ...p, bloodGroup: bg }))}
                                    className={`py-2 px-3 rounded-md text-xs font-semibold transition-all duration-150 border cursor-pointer ${form.bloodGroup === bg
                                        ? 'bg-blue-600 text-white border-blue-600'
                                        : 'bg-transparent border-edge text-fg-dim hover:border-fg-dim hover:text-fg-sec'
                                        }`}>{bg}</button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {step === 1 && (
                <div className="space-y-4" key="medical">
                    <div className="border border-edge rounded-lg p-3 text-fg-dim text-xs leading-relaxed mb-2">
                        {t.typeNA}
                    </div>
                    <div>
                        <label className="form-label">
                            {t.allergies} * <span className="text-red-600 text-[10px] font-medium uppercase tracking-wider ml-1">{t.critical}</span>
                        </label>
                        <textarea name="allergies" value={form.allergies} onChange={set} required rows={2} placeholder={t.allergiesP} className="form-input" />
                    </div>
                    <div>
                        <label className="form-label">{t.conditions} *</label>
                        <textarea name="conditions" value={form.conditions} onChange={set} required rows={2} placeholder={t.conditionsP} className="form-input" />
                    </div>
                    <div>
                        <label className="form-label">{t.medications} *</label>
                        <textarea name="medications" value={form.medications} onChange={set} required rows={2} placeholder={t.medicationsP} className="form-input" />
                    </div>
                    <div>
                        <label className="form-label">{t.surgeries} *</label>
                        <textarea name="surgeries" value={form.surgeries} onChange={set} required rows={2} placeholder={t.surgeriesP} className="form-input" />
                    </div>
                </div>
            )}

            {step === 2 && (
                <div className="space-y-4" key="contact">
                    <div>
                        <label className="form-label">{t.contactName} *</label>
                        <input name="contactName" value={form.contactName} onChange={set} required placeholder={t.contactName} className="form-input" />
                    </div>
                    <div>
                        <label className="form-label">{t.phoneNumber} *</label>
                        <input name="contactPhone" type="tel" value={form.contactPhone} onChange={set} required placeholder="+91 99999 99999" className="form-input" />
                    </div>
                    <div>
                        <label className="form-label">{t.doctorHospital}</label>
                        <input name="doctorHospital" value={form.doctorHospital} onChange={set} placeholder={t.doctorHospitalP} className="form-input" />
                    </div>
                </div>
            )}

            <div className="flex items-center gap-3 mt-8 pt-4 border-t border-edge">
                {step > 0 ? (
                    <button type="button" onClick={prev}
                        className="inline-flex items-center gap-2 py-2.5 px-5 rounded-lg text-sm font-medium text-fg-sec border border-edge hover:border-fg-dim hover:text-fg transition-colors cursor-pointer">
                        <ArrowLeft size={15} /> {t.previous}
                    </button>
                ) : (
                    hasSaved && (
                        <button type="button" onClick={handleDelete}
                            className="inline-flex items-center gap-2 py-2.5 px-5 rounded-lg text-sm font-medium text-fg-dim border border-edge hover:border-fg-dim hover:text-fg-sec transition-colors cursor-pointer">
                            <Trash2 size={14} /> {t.deleteSaved}
                        </button>
                    )
                )}

                <div className="flex-1" />

                {step < 2 ? (
                    <button type="button" onClick={next} disabled={!canAdvance()}
                        className="inline-flex items-center gap-2 py-2.5 px-6 rounded-lg text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed">
                        {t.next} <ArrowRight size={15} />
                    </button>
                ) : (
                    <button type="submit"
                        className="inline-flex items-center gap-2 py-2.5 px-6 rounded-lg text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors cursor-pointer">
                        <Lock size={15} /> {t.generateQR}
                    </button>
                )}
            </div>
        </form>
    );
}
