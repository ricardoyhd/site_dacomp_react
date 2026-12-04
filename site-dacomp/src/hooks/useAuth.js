import { useState } from "react";
import { login } from "../api/api";

// session storage: guarda o usuário logado só enquanto a aba estiver aberta
function getSavedUser() {
    const saved = sessionStorage.getItem('dc-user');
    return saved ? JSON.parse(saved) : null;
}

export function useAuth() {
    const [user, setUser] = useState(getSavedUser);

    async function signIn(email, password) {
        const loggedUser = await login(email, password);
        sessionStorage.setItem('dc-user', JSON.stringify(loggedUser));
        setUser(loggedUser);
    }

    function signOut() {
        sessionStorage.removeItem('dc-user');
        setUser(null);
    }

    return { user, signIn, signOut };
}
