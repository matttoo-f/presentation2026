const CardProject = ({title, description, link}) => {


    return (
        <>
        <div className="h-[200px] w-full bg-[#545454]">
            <div className="text-white p-2">
                <h2 className="font-bold">{title}</h2>
                <p>{description}</p>
                <button className="px-3 py-2 justify-center items-center border-white border-2 rounded-2xl mt-4"><a href={link} target="_blank" rel="noopener noreferrer">Ver proyecto</a></button>
            </div>
        </div>
        </>
    )
}
export default CardProject