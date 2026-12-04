export function Footer() {
    return (
        <footer className="bg-dc-900 text-white mt-8">
            <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col sm:flex-row sm:justify-between gap-6">
                <img src="/img/logo-dacomp-footer.png" alt="DAComp" className="h-16 w-auto shrink-0 self-start object-contain" />
                <div className="flex flex-col gap-2 text-sm">
                    <h4 className="font-bold text-base">Contato</h4>
                    <p>dacomp@ufscar.br</p>
                    <p>@dacomp_ufscar</p>
                    <a href="http://localhost:3001/events" className="self-start bg-dc-800 rounded-full px-5 py-2 font-bold text-xs">Comunidade do DC</a>
                </div>
            </div>
            <div className="bg-black/25 text-center text-xs py-3">© 2026 DAComp - Todos os direitos reservados</div>
        </footer>
    );
}
