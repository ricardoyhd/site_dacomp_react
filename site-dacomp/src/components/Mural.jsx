import { useState } from "react";
import { MessageBanner } from "./MessageBanner";
import { useMural } from "../hooks/useMural";

export function Mural() {
    const { items, loading, loadError } = useMural();
    const [current, setCurrent] = useState(0);

    function showPrevious() {
        setCurrent((current - 1 + items.length) % items.length);
    }

    function showNext() {
        setCurrent((current + 1) % items.length);
    }

    const item = items[current];

    return (
        <section className="max-w-4xl mx-auto px-4 py-8">
            <h3 className="flex flex-wrap items-baseline gap-x-3">
                <span className="text-3xl font-bold">Mural:</span>
                <span className="text-sm">Mantenha-se atualizado nas atividades do DC</span>
            </h3>

            {loadError && <div className="mt-4"><MessageBanner type="error" content={loadError} /></div>}

            <div className="relative mt-4 bg-slate-200 rounded-2xl overflow-hidden h-65 sm:h-90 lg:h-105 shadow-lg">
                {loading && <div className="h-full flex items-center justify-center">Carregando...</div>}

                {item && <>
                    <img src={item.image} alt={item.caption} className="w-full h-full object-cover" />
                    <p className="absolute top-0 right-0 max-w-[90%] bg-dc-800 text-white text-sm px-4 py-2 rounded-bl-xl">{item.caption}</p>
                    <button onClick={showPrevious} aria-label="Anterior" className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-dc-900 text-white">&lt;</button>
                    <button onClick={showNext} aria-label="Próximo" className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-dc-900 text-white">&gt;</button>
                    <p className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-dc-400 text-white text-xs rounded-full px-3 py-1">{current + 1} / {items.length}</p>
                </>}
            </div>
        </section>
    );
}
