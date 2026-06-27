import { FilePdf, CheckCircle, DownloadSimple, Spinner } from "@phosphor-icons/react";

export function PdfPreview({ docType, blobUrl, onGenerate, isGenerating, fileName }) {
    const labels = {
        proforma: 'Generar Proforma PDF',
        confirmacion: 'Generar Confirmación PDF',
        factura: 'Generar Factura PDF',
        contrato: 'Generar Contrato PDF'
    };

    return (
        <div className="sticky top-[88px] space-y-4">
            <button 
                onClick={onGenerate}
                disabled={isGenerating}
                className="w-full bg-brand-gold hover:bg-yellow-600 disabled:bg-yellow-700 disabled:opacity-70 text-white font-bold py-4 px-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-3 text-lg"
            >
                {isGenerating ? (
                    <Spinner weight="bold" className="animate-spin text-2xl" />
                ) : (
                    <FilePdf weight="bold" className="text-2xl" />
                )}
                <span>{isGenerating ? 'Generando...' : labels[docType]}</span>
            </button>

            {blobUrl ? (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-[700px]">
                    <div className="bg-slate-50 border-b border-slate-200 p-4 flex justify-between items-center">
                        <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm">
                            <CheckCircle weight="fill" className="text-lg" /> Documento Listo
                        </div>
                        <a 
                            href={blobUrl} 
                            download={fileName || `Documento_${docType}.pdf`}
                            className="bg-brand-blue hover:bg-blue-900 text-white text-sm font-semibold py-2 px-4 rounded-lg flex items-center gap-2 transition-colors"
                        >
                            <DownloadSimple weight="bold" /> Descargar
                        </a>
                    </div>
                    <iframe src={blobUrl} className="w-full flex-1 bg-slate-100"></iframe>
                </div>
            ) : (
                <div className="bg-white rounded-2xl border-2 border-dashed border-slate-300 h-[500px] flex flex-col items-center justify-center text-slate-400">
                    <FilePdf weight="light" className="text-6xl mb-3" />
                    <p className="font-medium">Completa el formulario y genera el documento</p>
                </div>
            )}
        </div>
    );
}
