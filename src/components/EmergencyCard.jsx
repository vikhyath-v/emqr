import { AlertTriangle, Activity, Pill, Scissors, Phone as PhoneIcon, Building2 } from 'lucide-react';
import { useLang } from '../context/LangContext';

export default function EmergencyCard({ data }) {
    const { fullName, age, gender, bloodGroup, allergies, conditions, medications, surgeries, contactName, contactPhone, doctorHospital } = data;
    const { t } = useLang();

    return (
        <div className="animate-fade-in max-w-lg mx-auto">
            <div className="bg-blue-600 rounded-t-lg px-5 py-3">
                <p className="text-xs font-semibold text-white uppercase tracking-widest text-center">{t.emergencyProfile}</p>
            </div>

            <div className="bg-card border border-edge border-t-0 rounded-b-lg overflow-hidden">
                <div className="px-5 py-5 border-b border-edge">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <h2 className="text-2xl font-bold text-fg leading-tight">{fullName}</h2>
                            <p className="text-fg-dim mt-1 text-sm">{age} {t.yrs} · {gender}</p>
                        </div>
                        {bloodGroup && (
                            <div className="shrink-0 bg-red-600 text-white font-bold text-base px-3 py-1.5 rounded-md">{bloodGroup}</div>
                        )}
                    </div>
                </div>

                {allergies && (
                    <div className="bg-alert-bg border-b border-alert-edge px-5 py-4">
                        <div className="flex items-center gap-2 mb-1.5">
                            <AlertTriangle size={14} className="text-red-600" />
                            <h3 className="text-[11px] font-semibold text-red-600 uppercase tracking-wider">{t.allergiesCritical}</h3>
                        </div>
                        <p className="text-fg text-sm font-medium">{allergies}</p>
                    </div>
                )}

                {conditions && (
                    <div className="px-5 py-4 border-b border-edge">
                        <div className="flex items-center gap-2 mb-1.5">
                            <Activity size={14} className="text-accent-text" />
                            <h3 className="text-[11px] font-semibold text-fg-dim uppercase tracking-wider">{t.chronicConditions}</h3>
                        </div>
                        <p className="text-fg-sec text-sm">{conditions}</p>
                    </div>
                )}

                {medications && (
                    <div className="px-5 py-4 border-b border-edge">
                        <div className="flex items-center gap-2 mb-1.5">
                            <Pill size={14} className="text-accent-text" />
                            <h3 className="text-[11px] font-semibold text-fg-dim uppercase tracking-wider">{t.currentMedications}</h3>
                        </div>
                        <p className="text-fg-sec text-sm">{medications}</p>
                    </div>
                )}

                {surgeries && (
                    <div className="px-5 py-4 border-b border-edge">
                        <div className="flex items-center gap-2 mb-1.5">
                            <Scissors size={14} className="text-accent-text" />
                            <h3 className="text-[11px] font-semibold text-fg-dim uppercase tracking-wider">{t.pastSurgeries}</h3>
                        </div>
                        <p className="text-fg-sec text-sm">{surgeries}</p>
                    </div>
                )}

                <div className="px-5 py-4">
                    <div className="flex items-center gap-2 mb-3">
                        <PhoneIcon size={14} className="text-accent-text" />
                        <h3 className="text-[11px] font-semibold text-fg-dim uppercase tracking-wider">{t.emergencyContact}</h3>
                    </div>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                        <div>
                            <p className="text-fg font-medium text-sm">{contactName}</p>
                            {doctorHospital && (
                                <div className="flex items-center gap-1.5 mt-1">
                                    <Building2 size={12} className="text-fg-dim" />
                                    <p className="text-fg-dim text-xs">{doctorHospital}</p>
                                </div>
                            )}
                        </div>
                        <a href={`tel:${contactPhone}`}
                            className="inline-flex items-center gap-2 py-2.5 px-5 rounded-lg font-medium text-sm text-white bg-blue-600 hover:bg-blue-700 transition-colors">
                            <PhoneIcon size={14} /> {t.call} {contactPhone}
                        </a>
                    </div>
                </div>
            </div>

            <div className="mt-4 text-center text-fg-dim text-[11px]">
                <p>{t.generatedBy}</p>
            </div>
        </div>
    );
}
