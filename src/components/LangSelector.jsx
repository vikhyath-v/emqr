import { useLang } from '../context/LangContext';
import { LANGUAGES } from '../i18n/languages';
import { Globe } from 'lucide-react';

export default function LangSelector() {
    const { lang, setLang } = useLang();

    return (
        <div className="relative inline-flex items-center gap-1.5">
            <Globe size={15} className="text-fg-dim pointer-events-none" />
            <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                className="appearance-none bg-transparent text-xs font-medium text-fg-sec cursor-pointer pr-4 py-1 border-none outline-none focus:ring-0"
                aria-label="Select language"
            >
                {LANGUAGES.map((l) => (
                    <option key={l.code} value={l.code}>
                        {l.native}
                    </option>
                ))}
            </select>
        </div>
    );
}
