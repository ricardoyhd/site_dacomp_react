import { useState } from "react";

import { Button } from "../components/Button";
import { FormInput } from "../components/FormInput";
import { FormSelect } from "../components/FormSelect";
import { FormTextArea } from "../components/FormTextArea";
import { MessageBanner } from "../components/MessageBanner";
import { PageTitle } from "../components/PageTitle";
import { sendComplaint } from "../api/api";

const categories = ['Crítica', 'Sugestão', 'Denúncia', 'Infraestrutura', 'Outro'];

function Ouvidoria() {
    const [subject, setSubject] = useState('');
    const [category, setCategory] = useState('');
    const [message, setMessage] = useState('');
    const [sending, setSending] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    async function submit() {
        setSuccessMessage('');
        setErrorMessage('');

        if (subject.trim().length === 0 || category.length === 0 || message.trim().length < 10) {
            setErrorMessage('Preencha o assunto, escolha uma categoria e descreva a situação (mínimo 10 caracteres).');
            return;
        }

        setSending(true);
        try {
            await sendComplaint({ subject: subject, category: category, message: message });
            setSubject('');
            setCategory('');
            setMessage('');
            setSuccessMessage('Mensagem enviada anonimamente. Obrigado!');
        } catch (err) {
            setErrorMessage(err.message);
        }
        setSending(false);
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <PageTitle title="Ouvidoria:" subtitle="Envie críticas, sugestões ou denúncias de forma 100% anônima." />

            <div className="flex flex-col items-stretch mt-4">
                <FormInput id="subject" label="Assunto da mensagem" type="text" value={subject} onChange={e => setSubject(e.target.value)} />
                <FormSelect id="category" label="Categoria" options={categories} value={category} onChange={e => setCategory(e.target.value)} />
                <FormTextArea id="message" label="Sua mensagem (anônima)" rows={8} value={message} onChange={e => setMessage(e.target.value)} />
                <div className="m-2"></div>

                {errorMessage && <MessageBanner type="error" content={errorMessage} />}
                {successMessage && <MessageBanner type="info" content={successMessage} />}

                <p className="text-xs text-slate-600 my-3">Seus dados não estão sendo coletados. O envio é completamente sigiloso.</p>
                <Button label={sending ? 'Enviando...' : 'Enviar anonimamente'} action={submit} color="purple" />
            </div>
        </div>
    );
}

export default Ouvidoria;
