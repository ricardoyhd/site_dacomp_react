export function Hero() {
    return (
        <div
            className="h-[70vh] min-h-80 md:h-[calc(100vh-4rem)] md:min-h-125 bg-dc-800 bg-cover bg-center flex items-center justify-center px-4"
            style={{ backgroundImage: "url('/img/fundo-dacomp.png')" }}>
            <img src="/img/logo-dacomp-hero.png" alt="DAComp" className="w-64 sm:w-96 h-auto max-w-full object-contain" />
        </div>
    );
}
