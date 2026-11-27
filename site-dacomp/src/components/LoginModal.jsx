import { useState } from "react";
import { Button } from "./Button";
import { FormInput } from "./FormInput";
import { MessageBanner } from "./MessageBanner";

export function LoginModal({ onSignIn, onClose }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [sending, setSending] = useState(false);

    async function submit() {
        setErrorMessage('');
        setSending(true);
        try {
            await onSignIn(email, password);
            onClose();
        } catch (err) {
            setErrorMessage(err.message);
            setSending(false);
        }
    }

    return (
        <div onClick={onClose} className="fixed inset-0 z-50 bg-black/50 flex justify-center items-center px-4">
            <div onClick={e => e.stopPropagation()} className="bg-white rounded-2xl p-6 w-full max-w-sm flex flex-col items-stretch shadow-xl">
                <div className="text-2xl font-bold pb-2">Login</div>
                <FormInput id="email" label="E-mail" type="text" value={email} onChange={e => setEmail(e.target.value)} />
                <FormInput id="password" label="Senha" type="password" value={password} onChange={e => setPassword(e.target.value)} />
                <div className="m-2"></div>
                {errorMessage && <MessageBanner type="error" content={errorMessage} />}
                <div className="m-2"></div>
                <Button label={sending ? 'Entrando...' : 'Entrar'} action={submit} color="purple" />
            </div>
        </div>
    );
}
