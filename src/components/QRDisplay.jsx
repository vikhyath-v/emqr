import { QRCodeSVG } from 'qrcode.react';
import { useState } from 'react';
import { Copy, Check, Printer, RefreshCw, Lightbulb } from 'lucide-react';
import { useLang } from '../context/LangContext';

export default function QRDisplay({ url, onRegenerate }) {
    const [copied, setCopied] = useState(false);
    const { t } = useLang();

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            const el = document.createElement('textarea');
            el.value = url;
            document.body.appendChild(el);
            el.select();
            document.execCommand('copy');
            document.body.removeChild(el);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <div className="animate-fade-in text-center space-y-6">
            <div className="inline-block border border-edge rounded-xl p-1">
                <div className="bg-white p-5 rounded-lg">
                    <QRCodeSVG value={url} size={220} level="M" includeMargin={false} bgColor="#ffffff" fgColor="#1a1612" />
                </div>
            </div>

            <div>
                <p className="text-fg-dim text-xs mb-2">{t.scanQR}</p>
                <div className="border border-edge rounded-lg p-3 max-w-md mx-auto">
                    <p className="text-[11px] text-fg-dim break-all font-mono line-clamp-2">{url}</p>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 justify-center max-w-md mx-auto">
                <button onClick={handleCopy}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-xs font-medium border border-edge text-fg-sec hover:text-fg hover:border-fg-dim transition-colors cursor-pointer">
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    {copied ? t.copied : t.copyLink}
                </button>
                <button onClick={() => window.print()}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-xs font-medium border border-edge text-fg-sec hover:text-fg hover:border-fg-dim transition-colors cursor-pointer">
                    <Printer size={14} /> {t.printQR}
                </button>
                <button onClick={onRegenerate}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-xs font-medium border border-edge text-fg-sec hover:text-fg hover:border-fg-dim transition-colors cursor-pointer">
                    <RefreshCw size={14} /> {t.regenerate}
                </button>
            </div>

            <div className="border border-edge rounded-lg p-4 text-left max-w-md mx-auto">
                <div className="flex items-start gap-2.5">
                    <Lightbulb size={14} className="text-accent-text shrink-0 mt-0.5" />
                    <p className="text-xs text-fg-dim leading-relaxed">{t.qrTip}</p>
                </div>
            </div>
        </div>
    );
}
