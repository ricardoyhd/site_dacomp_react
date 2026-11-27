export function FormTextArea({ id, value, label, rows, onChange }) {
    return <div className="flex flex-col text-sm w-full">
        <label htmlFor={id} className="mt-2">{label}</label>
        <textarea value={value} onChange={onChange} id={id} rows={rows} className="p-2 rounded bg-slate-200 resize-none" />
    </div>;
}
