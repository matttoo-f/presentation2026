import { FaWhatsapp } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";


const Contact = () => {
    return (
        <>
            <div className="bg-[#CFCFCF] flex flex-col h-screen gap-4 pt-[70px] p-4">
                <div>
                    <h1 className="text-3xl font-bold">¿Tiénes alguna idea o proyecto en mente? Convercemos...</h1>
                </div>
                <div className="p-4 border-2 rounded-xl h-[300px] flex flex-col gap-4 justify-around items-center">
                    <div className="flex justify-around items-center p-8 border-2 rounded-2xl w-full bg-[green]/10">
                        <h2>Envíame un WhatsApp</h2>
                        <h2 className="text-2xl"><FaWhatsapp /></h2>
                    </div>
                    <p>O si prefieres</p>
                    <div className="flex justify-around items-center p-8 border-2 rounded-2xl w-full bg-[blue]/10">
                        <h2>Envíame un Email</h2>
                        <h2 className="text-2xl"><MdOutlineEmail /></h2>
                    </div>
                </div>
                <div>
                    <p>Disponible para proyectos de diseño y desarrollo web, colaboraciones y asesorías.</p>
                </div>
            </div>
        </>
    )
}
export default Contact