export function MessageBanner({ content, type }) {
    let bannerColorClasses;
    if (type === 'info') {
        bannerColorClasses = 'bg-green-200';
    } else if (type === 'warning') {
        bannerColorClasses = 'bg-amber-200';
    } else if (type === 'error') {
        bannerColorClasses = 'bg-red-200';
    } else {
        throw 'Banner tem que ser info, warning ou error. Tipo recebido: ' + type;
    }

    const bannerClasses = bannerColorClasses + ' text-center rounded p-2 w-full text-sm';

    return <div className={bannerClasses}>
        {content}
    </div>;
}
