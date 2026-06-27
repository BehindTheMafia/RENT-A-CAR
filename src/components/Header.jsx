import { Car } from "@phosphor-icons/react";

export function Header() {
    return (
        <header className="bg-brand-blue shadow-lg sticky top-0 z-50">
            <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-4">
                <div className="bg-white/10 p-3 rounded-xl">
                    <Car weight="fill" className="text-brand-gold text-3xl" />
                </div>
                <div>
                    <h1 className="text-white text-2xl font-extrabold tracking-wide">TM RENT A CAR</h1>
                    <p className="text-brand-gold text-xs font-medium tracking-wide">Propietaria: M. Auxiliadora Torres M. · RUC: 4011107950010N</p>
                </div>
            </div>
        </header>
    );
}
