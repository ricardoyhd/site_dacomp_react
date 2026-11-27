import { useState } from "react";
import { Link } from "react-router";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import ptBrLocale from "@fullcalendar/core/locales/pt-br";

import { MessageBanner } from "../components/MessageBanner";
import { PageTitle } from "../components/PageTitle";
import { useEvents } from "../hooks/useEvents";
import { formatDate } from "../utils/utils";

function Calendario() {
    const { events, loading, loadError } = useEvents();
    const [selectedDate, setSelectedDate] = useState(null);

    // formato que o FullCalendar entende
    const calendarEvents = events.map(e => ({
        id: e.id,
        title: e.title,
        start: e.time ? `${e.date}T${e.time}` : e.date,
    }));

    const selectedEvents = events.filter(e => e.date === selectedDate);

    const eventDetails = selectedEvents.map(e => <p key={e.id} className="mb-2">
        <b>{formatDate(e.date)}{e.time && ' às ' + e.time} – {e.title}</b>
        {e.description && <><br />{e.description}</>}
    </p>);

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <PageTitle title="Calendário:" subtitle="Confira as datas importantes e atividades no DC e UFSCar" />
                <Link to="/evento" className="bg-dc-800 hover:bg-dc-900 text-white font-bold rounded px-4 py-2 text-sm">+ Publicar evento</Link>
            </div>

            <div className="m-3"></div>
            {loadError && <MessageBanner type="error" content={loadError} />}
            {loading && <div className="text-sm">Carregando...</div>}

            <div className="mt-3 bg-white border border-slate-300 rounded-xl p-3">
                <FullCalendar
                    plugins={[dayGridPlugin, interactionPlugin]}
                    initialView="dayGridMonth"
                    locale={ptBrLocale}
                    height="auto"
                    fixedWeekCount={false}
                    headerToolbar={{ left: 'prev,next today', center: 'title', right: '' }}
                    events={calendarEvents}
                    dateClick={info => setSelectedDate(info.dateStr)}
                    eventClick={info => setSelectedDate(info.event.startStr.slice(0, 10))}
                />
            </div>

            <div className="mt-4 text-sm">
                {selectedDate !== null && selectedEvents.length === 0 && <p>Nenhuma atividade em {formatDate(selectedDate)}.</p>}
                {eventDetails}
            </div>
        </div>
    );
}

export default Calendario;
