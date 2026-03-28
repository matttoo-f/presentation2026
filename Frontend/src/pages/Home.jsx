import { useState } from "react"
import { Link } from "react-router-dom"
import WhatIDo from "../components/Home/WhatIDo"
import CardHome from "../components/Projects/cardHome"
const Home = () => {

    const [visible, setVisible] = useState(false)
    
    return (
        <>
            <div className="bg-[#CFCFCF] flex flex-col h-screen pt-[70px] p-4 gap-4">
                <div className="flex flex-col ">
                    <h1 className="text-4xl font-bold">HOLA!!</h1>
                    <h2 className="text-3xl font-bold">Soy Matías Farfán</h2>
                    <h4>UX/UI & Product Designer | Full-Stack JavaScript</h4>
                    
                    <p>
                        Diseño experiencias que generan valor real, combinando estrategia, narrativa y ejecución visual.
                    </p>
                    <Link to="/contact" className="bg-[#000] text-[#fff] py-2 px-4 rounded-md hover:bg-[#333]">
                        Convercémos
                    </Link>
                </div>
                <WhatIDo/>
                <CardHome/>
                <p>Siempre buscando crear soluciones simples a problemas complejos!!</p>
            </div>
        </>
    )
}
export default Home