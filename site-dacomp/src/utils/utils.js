// '2026-12-05' vira '05/12/2026'
export function formatDate(date) {
    return date.split('-').reverse().join('/');
}
