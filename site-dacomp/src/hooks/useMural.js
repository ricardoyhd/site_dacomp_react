import { useEffect, useState } from "react";
import { getMural } from "../api/api";

export function useMural() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState('');

    useEffect(() => {
        async function fetchMural() {
            try {
                setItems(await getMural());
            } catch (err) {
                setLoadError(err.message);
            }
            setLoading(false);
        }
        fetchMural();
    }, []);

    return { items, loading, loadError };
}
