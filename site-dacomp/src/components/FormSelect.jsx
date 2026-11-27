export function FormSelect({ id, value, label, options, onChange }) {
    const optionItems = options.map(option => <option key={option} value={option}>{option}</option>);

    return <div className="flex flex-col text-sm w-full">
        <label htmlFor={id} className="mt-2">{label}</label>
        <select value={value} onChange={onChange} id={id} className="p-2 rounded bg-slate-200">
            <option value="">Selecione...</option>
            {optionItems}
        </select>
    </div>;
}
