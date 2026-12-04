import { useState } from "react";
import { Link, useOutletContext } from "react-router";

import { Button } from "../components/Button";
import { FormInput } from "../components/FormInput";
import { FormTextArea } from "../components/FormTextArea";
import { MessageBanner } from "../components/MessageBanner";
import { PageTitle } from "../components/PageTitle";
import { useEvents } from "../hooks/useEvents";
import { formatDate } from "../utils/utils";

function Evento() {
    // o Layout entrega o usuário logado para as páginas
    const { user, openLogin } = useOutletContext();
    const { events, loading, loadError, addEvent, removeEvent } = useEvents();

    const [title, setTitle] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [description, setDescription] = useState('');
    const [sending, setSending] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    async function submit() {
        setSuccessMessage('');
        setErrorMessage('');

        if (title.trim().length === 0 || date.length === 0) {
            setErrorMessage('Informe o título e a data.');
            return;
        }

        setSending(true);
        try {
            await addEvent({ title: title, date: date, time: time, description: description });
            setSuccessMessage('Evento publicado no calendário.');
            setTitle('');
            setDate('');
            setTime('');
            setDescription('');
        } catch (err) {
            setErrorMessage(err.message);
        }
        setSending(false);
    }

    async function remove(id) {
        setSuccessMessage('');
        setErrorMessage('');
        try {
            await removeEvent(id);
        } catch (err) {
            setErrorMessage(err.message);
        }
    }

    const eventRows = events.map(e => <li key={e.id} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
        <span><b>{formatDate(e.date)}</b>{e.time && ' ' + e.time} – {e.title}</span>
        <Button label="Excluir" action={() => remove(e.id)} color="red" />
    </li>);

    return (
        <div className="max-w-3xl mx-auto px-4 py-8">
            <PageTitle title="Publicar evento:" subtitle="Aparece no calendário" />
            <div className="py-2 flex flex-wrap items-center justify-between">
                <Button label="← Voltar ao calendário" to="/calendario" color="purple" />
            </div>
            <div className="m-2"></div>

            {user === null && <div className="flex flex-col items-start gap-3">
                                <MessageBanner type="warning" content="Faça login para publicar eventos no calendário." />
                                <Button label="Fazer login" action={openLogin} color="purple" />
                              </div>}

            {user !== null && <>
                <div className="grid gap-x-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                        <FormInput id="title" label="Título" type="text" value={title} onChange={e => setTitle(e.target.value)} />
                    </div>
                    <FormInput id="date" label="Data" type="date" value={date} onChange={e => setDate(e.target.value)} />
                    <FormInput id="time" label="Horário (opcional)" type="time" value={time} onChange={e => setTime(e.target.value)} />
                    <div className="sm:col-span-2">
                        <FormTextArea id="description" label="Descrição (opcional)" rows={3} value={description} onChange={e => setDescription(e.target.value)} />
                    </div>
                </div>
                <div className="m-2"></div>

                {errorMessage && <MessageBanner type="error" content={errorMessage} />}
                {successMessage && <MessageBanner type="info" content={successMessage} />}
                <div className="m-2"></div>

                <div className="flex flex-col items-stretch">
                    <Button label={sending ? 'Publicando...' : 'Publicar no calendário'} action={submit} color="purple" />
                </div>

                <h4 className="mt-10 mb-3 font-bold text-lg">Eventos publicados</h4>
                {loadError && <MessageBanner type="error" content={loadError} />}
                {loading && <div className="text-sm">Carregando...</div>}
                {!loading && !loadError && events.length === 0 && <div className="text-sm">Nenhum evento publicado.</div>}
                {events.length > 0 &&
                    <ul className="divide-y divide-slate-200 bg-white border border-slate-300 rounded">
                        {eventRows}
                    </ul>
                }
            </>}
        </div>
    );
}

export default Evento;
