import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Pencil } from 'lucide-react';
import MedicalForm from '../components/MedicalForm';
import QRDisplay from '../components/QRDisplay';
import { generateKey, obfuscateKey, encryptData } from '../utils/encryptor';
import { packPayload } from '../utils/compressor';
import { useLang } from '../context/LangContext';

export default function Generate() {
    const [qrUrl, setQrUrl] = useState(null);
    const { t } = useLang();

    const buildQRUrl = useCallback((formData) => {
        const secretKey = generateKey();
        const encrypted = encryptData(formData, secretKey);
        const mixedKey = obfuscateKey(secretKey);
        const payload = { d: encrypted, k: mixedKey, t: Date.now() };
        const packed = packPayload(payload);
        setQrUrl(`${window.location.origin}/view?p=${packed}`);
    }, []);

    const handleRegenerate = () => {
        const saved = localStorage.getItem('emergencyProfile');
        if (saved) buildQRUrl(JSON.parse(saved));
    };

    return (
        <div className="min-h-screen px-4 py-8">
            <div className="max-w-xl mx-auto">
                <div className="flex items-center justify-between mb-10">
                    <Link to="/" className="inline-flex items-center gap-1.5 text-fg-dim hover:text-fg-sec transition-colors text-sm">
                        <ArrowLeft size={15} /> {t.home}
                    </Link>
                    <p className="text-sm font-semibold text-fg">Em<span className="text-accent-text">QR</span></p>
                </div>

                {!qrUrl ? (
                    <>
                        <div className="mb-8">
                            <h2 className="text-xl font-bold text-fg mb-1">{t.createProfile}</h2>
                            <p className="text-sm text-fg-dim">{t.profileDesc}</p>
                        </div>
                        <MedicalForm onSubmit={buildQRUrl} />
                    </>
                ) : (
                    <>
                        <div className="text-center mb-8">
                            <div className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-edge mb-4">
                                <CheckCircle size={20} className="text-accent-text" />
                            </div>
                            <h2 className="text-xl font-bold text-fg mb-1">{t.qrReady}</h2>
                            <p className="text-sm text-fg-dim">{t.qrReadyDesc}</p>
                        </div>
                        <QRDisplay url={qrUrl} onRegenerate={handleRegenerate} />
                        <div className="text-center mt-8">
                            <button onClick={() => setQrUrl(null)} className="inline-flex items-center gap-1.5 text-fg-dim hover:text-fg-sec text-xs transition-colors">
                                <Pencil size={12} /> {t.editProfile}
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
