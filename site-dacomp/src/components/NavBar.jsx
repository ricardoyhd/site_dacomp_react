import { useState } from "react";
import { Link, NavLink } from "react-router";
import { Button } from "./Button";

const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Calendário', to: '/calendario' },
    { label: 'Ouvidoria', to: '/ouvidoria' },
];

export function NavBar({ user, onLogin, onLogout }) {
    const [mobileMenuShown, setMobileMenuShown] = useState(false);

    function toggleMobileMenuShown() {
        setMobileMenuShown(!mobileMenuShown);
    }

    // o NavLink sabe sozinho qual é a página atual (isActive)
    const links = navLinks.map(link =>
        <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            onClick={() => setMobileMenuShown(false)}
            className={({ isActive }) => `py-1 border-b-2 ${isActive ? 'border-white font-bold' : 'border-transparent'}`}>
            {link.label}
        </NavLink>
    );

    return (
        <header className="bg-dc-900 text-white sticky top-0 z-40">
            <div className="max-w-6xl mx-auto px-4 h-16 flex flex-row items-center justify-between">
                <Link to="/" className="shrink-0">
                    <img src="/img/logo-dacomp-header.png" alt="DAComp" className="h-10 w-auto object-contain" />
                </Link>
                <nav className="hidden md:flex gap-8">
                    {links}
                </nav>
                <div className="flex items-center gap-2">
                    {user === null && <Button label="Login" action={onLogin} color="white" />}
                    {user !== null && <Button label="Sair" action={onLogout} color="white" />}
                    <button onClick={toggleMobileMenuShown} aria-label="Menu" className="md:hidden p-2 text-2xl leading-none"> 
                        &#9776;
                    </button>

                </div>
            </div>
            {mobileMenuShown &&
                <nav className="flex flex-col gap-3 px-4 pb-3 md:hidden border-t border-white/10 pt-3">
                    {links}
                </nav>
            }
        </header>
    );
}