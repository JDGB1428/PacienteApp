type PacientsDetailsItemProps = {
    label:string,
    data:string
}

export default function PacientsDetailsItem({label, data}:PacientsDetailsItemProps) {
    return (
        <p className='mb-3 font-bold text-gray-700 uppercase'>{label}: {''}
            <span className='font-normal normal-case'>{data}</span>
        </p>
    )
}
