import { useState } from "react";
import { Outlet } from "react-router";
import { NavBar } from "../components/NavBar";
import { Footer } from "../components/Footer";
import { LoginModal } from "../components/LoginModal";
import { useAuth } from "../hooks/useAuth";

const Layout = () => {
    const { user, signIn, signOut } = useAuth();
    const [loginShown, setLoginShown] = useState(false);

    return (
        <div className="bg-slate-50 text-dc-900 min-h-screen flex flex-col">
            <NavBar user={user} onLogin={() => setLoginShown(true)} onLogout={signOut} />
            <main className="flex-1">
                <Outlet context={{ user: user, openLogin: () => setLoginShown(true) }} />
            </main>
            <Footer />
            {loginShown && <LoginModal onSignIn={signIn} onClose={() => setLoginShown(false)} />}
        </div>
    );
};

export default Layout;
