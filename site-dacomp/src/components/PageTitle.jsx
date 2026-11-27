export function PageTitle({ title, subtitle }) {
    return (
        <h3 className="flex flex-wrap items-baseline gap-x-3">
            <span className="text-3xl font-bold">{title}</span>
            <span className="text-sm">{subtitle}</span>
        </h3>
    );
}
