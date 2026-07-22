import type { IFormCard } from "../../../types"
const FormCard = ({icon,title,subtitle,backgroundcolor}:IFormCard) => {
    return (
        <>
            <div className={`${backgroundcolor} flex flex-col bg-car border-2 border-text-secondary rounded-2xl justify-center items-center text-center px-2 py-8`}>
                <div className="bg-white rounded-xl p-2 text-4xl text-text-secondary mb-3">{icon}</div>
                <h3 className="font-medium text-lg mb-2">{title}</h3>
                <p className="text-sm font-extralight text-center text-gray-400">{subtitle}</p>
            </div>
        </>
    )
}

export default FormCard