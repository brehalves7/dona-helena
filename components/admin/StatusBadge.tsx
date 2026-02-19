type Status = 'Pendente' | 'Em Produção' | 'Finalizado'

const styles: Record<Status, string> = {
    'Pendente': 'bg-amber-100 text-amber-800 border border-amber-200',
    'Em Produção': 'bg-sky-100 text-sky-800 border border-sky-200',
    'Finalizado': 'bg-emerald-100 text-emerald-800 border border-emerald-200',
}

const dots: Record<Status, string> = {
    'Pendente': 'bg-amber-500',
    'Em Produção': 'bg-sky-500',
    'Finalizado': 'bg-emerald-500',
}

export function StatusBadge({ status }: { status: Status }) {
    return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${styles[status]}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${dots[status]}`} />
            {status}
        </span>
    )
}
