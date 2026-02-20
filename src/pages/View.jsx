import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Loader2, AlertTriangle, ArrowLeft } from 'lucide-react';
import EmergencyCard from '../components/EmergencyCard';
import { deobfuscateKey, decryptData } from '../utils/encryptor';
import { unpackPayload } from '../utils/compressor';
import { useLang } from '../context/LangContext';

export default function View() {
    const [searchParams] = useSearchParams();
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const { t } = useLang();

    useEffect(() => {
        const packed = searchParams.get('p');
        if (!packed) {
            setError('noData');
            setLoading(false);
            return;
        }
        try {
            const unpacked = unpackPayload(packed);
            if (!unpacked?.d || !unpacked?.k) throw new Error('Invalid payload');
            const secretKey = deobfuscateKey(unpacked.k);
            const decrypted = decryptData(unpacked.d, secretKey);
            if (!decrypted?.fullName) throw new Error('Invalid data');
            setData(decrypted);
        } catch (err) {
            console.error('Decryption error:', err);
            setError('cantRead');
        } finally {
            setLoading(false);
        }
    }, [searchParams]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center animate-fade-in">
                    <Loader2 size={24} className="animate-spin mx-auto mb-3 text-accent-text" />
                    <p className="text-fg-dim text-sm">{t.decrypting}</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center px-4">
                <div className="text-center max-w-sm animate-fade-in">
                    <AlertTriangle size={28} className="mx-auto mb-4 text-fg-dim" />
                    <h1 className="text-lg font-semibold text-fg mb-2">{t.dataUnavailable}</h1>
                    <p className="text-sm text-fg-dim mb-6">{t[error]}</p>
                    <Link to="/" className="inline-flex items-center gap-1.5 py-2.5 px-5 rounded-lg text-sm font-medium border border-edge text-fg-sec hover:text-fg hover:border-fg-dim transition-colors">
                        <ArrowLeft size={14} /> {t.goToEmQR}
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen px-4 py-6">
            <EmergencyCard data={data} />
        </div>
    );
}
