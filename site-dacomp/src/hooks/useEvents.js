import { useEffect, useState } from "react";
import { createEvent, deleteEvent, getEvents } from "../api/api";

export function useEvents() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState('');

    useEffect(() => {
        async function fetchEvents() {
            try {
                setEvents(await getEvents());
            } catch (err) {
                setLoadError(err.message);
            }
            setLoading(false);
        }
        fetchEvents();
    }, []);

    // depois de criar ou excluir, busca a lista de novo para ficar igual à do servidor
    async function addEvent(event) {
        await createEvent(event);
        setEvents(await getEvents());
    }

    async function removeEvent(id) {
        await deleteEvent(id);
        setEvents(await getEvents());
    }

    return { events, loading, loadError, addEvent, removeEvent };
}
