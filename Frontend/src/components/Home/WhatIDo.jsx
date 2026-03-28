const WhatIDo = () => {
    return (
        <>
            <div className="w-full flex flex-col gap-4 justify-around">
                <h1>¡Qué hago!</h1>
                <div className="flex justify-around gap-3">
                    <div className="w-full p-3 border-1 border-black rounded-xl flex flex-col items-center justify-center">
                        Diseño UX/UI
                    </div>
                    <div className="w-full p-3 border-1 border-black rounded-xl flex flex-col items-center justify-center">
                        Desarrollo web
                    </div>
                    <div className="w-full p-3 border-1 border-black rounded-xl flex flex-col items-center justify-center">
                        Optimización de experiencias
                    </div>
                    
                </div>
            </div>
        </>
    )
}
export default WhatIDo