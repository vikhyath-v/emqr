import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Zap, Smartphone, Globe, Lock, Server } from 'lucide-react';
import { useLang } from '../context/LangContext';

export default function Home() {
    const { t } = useLang();
    return (
        <div className="min-h-screen flex flex-col">
            {/* Hero */}
            <section className="flex-1 flex flex-col items-center justify-center text-center px-4 py-20">
                <div className="max-w-xl mx-auto animate-fade-in">
                    <div className="inline-flex items-center gap-2 border border-edge rounded-full px-3.5 py-1 mb-8 text-xs text-fg-dim tracking-wide">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                        {t.badge}
                    </div>

                    <h1 className="text-5xl sm:text-6xl font-bold text-fg leading-tight tracking-tight mb-4">
                        Em<span className="text-accent-text">QR</span>
                    </h1>
                    <p className="text-lg text-fg-sec mb-2">{t.subtitle}</p>
                    <p className="text-sm text-fg-dim max-w-sm mx-auto mb-10 leading-relaxed">{t.heroDesc}</p>

                    <Link
                        to="/generate"
                        className="inline-flex items-center gap-2.5 py-3 px-6 rounded-lg font-medium text-sm text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-150"
                    >
                        {t.createBtn}
                        <ArrowRight size={16} />
                    </Link>
                </div>
            </section>

            {/* How It Works */}
            <section className="px-4 pb-20">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-sm font-medium text-fg-dim text-center uppercase tracking-widest mb-10">{t.howItWorks}</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-edge rounded-lg overflow-hidden border border-edge">
                        {[
                            { icon: Shield, step: '01', title: t.step01, desc: t.step01d },
                            { icon: Lock, step: '02', title: t.step02, desc: t.step02d },
                            { icon: Zap, step: '03', title: t.step03, desc: t.step03d },
                        ].map((item, i) => (
                            <div key={i} className="bg-card p-6">
                                <div className="flex items-center gap-3 mb-3">
                                    <item.icon size={18} className="text-accent-text" />
                                    <span className="text-[10px] font-mono text-fg-dim tracking-wider">{item.step}</span>
                                </div>
                                <h3 className="text-sm font-semibold text-fg mb-1.5">{item.title}</h3>
                                <p className="text-xs text-fg-dim leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="px-4 pb-20">
                <div className="max-w-3xl mx-auto">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {[
                            { icon: Zap, text: t.feat1 },
                            { icon: Smartphone, text: t.feat2 },
                            { icon: Lock, text: t.feat3 },
                            { icon: Globe, text: t.feat4 },
                            { icon: Shield, text: t.feat5 },
                            { icon: Server, text: t.feat6 },
                        ].map((f, i) => (
                            <div key={i} className="flex items-center gap-3 border border-edge rounded-lg px-4 py-3">
                                <f.icon size={15} className="text-accent-text shrink-0" />
                                <p className="text-sm text-fg-sec">{f.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <footer className="text-center py-8 text-fg-dim text-xs border-t border-edge">
                {t.footer}
            </footer>
        </div>
    );
}
