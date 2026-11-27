export function FormInput({ id, value, label, type, onChange }) {
    return <div className="flex flex-col text-sm w-full">
        <label htmlFor={id} className="mt-2">{label}</label>
        <input value={value} onChange={onChange} id={id} type={type} className="p-2 rounded bg-slate-200" />
    </div>;
}
