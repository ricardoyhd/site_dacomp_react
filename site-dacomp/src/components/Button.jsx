export function Button({ label, color, action }) {
    let buttonColorClasses;
    if (color === 'white') {
        buttonColorClasses = 'bg-white hover:bg-dc-100 text-dc-900';
    } else if (color === 'purple') {
        buttonColorClasses = 'bg-dc-800 hover:bg-dc-900 text-white';
    } else if (color === 'red') {
        buttonColorClasses = 'bg-red-700 hover:bg-red-900 text-white';
    } else {
        throw 'Botão deve ser branco, roxo ou vermelho. Cor recebida: ' + color;
    }

    const buttonClasses = buttonColorClasses + ' font-bold rounded-full px-5 py-2 text-sm text-center';

    return <button onClick={action} className={buttonClasses}>{label}</button>;
}
