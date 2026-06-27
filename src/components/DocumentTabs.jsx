import { ClipboardText, CheckCircle, Receipt, FileText } from "@phosphor-icons/react";

export function DocumentTabs({ activeTab, onTabChange }) {
    const tabs = [
        { id: 'proforma', label: 'Proforma', icon: ClipboardText },
        { id: 'confirmacion', label: 'Confirmación', icon: CheckCircle },
        { id: 'factura', label: 'Factura', icon: Receipt },
        { id: 'contrato', label: 'Contrato', icon: FileText }
    ];

    return (
        <div className="bg-white p-2 rounded-2xl shadow-sm border border-slate-200 flex flex-wrap sm:flex-nowrap gap-2">
            {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                
                return (
                    <button
                        key={tab.id}
                        onClick={() => onTabChange(tab.id)}
                        className={`flex-1 py-3 px-2 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                            isActive 
                            ? 'bg-brand-blue text-white shadow-sm' 
                            : 'bg-white text-slate-500 hover:bg-slate-50'
                        }`}
                    >
                        <Icon weight="fill" className="text-lg" /> {tab.label}
                    </button>
                );
            })}
        </div>
    );
}
