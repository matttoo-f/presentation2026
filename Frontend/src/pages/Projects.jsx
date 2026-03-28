import CardProject from "../components/Projects/Cardproject"
import ProjectData from "../components/inAll/projectsData.json"

const Projects = () => {
    return (
        <>
            <div className="bg-[#CFCFCF] flex flex-col gap-4 pb-[150px]">
                <div className="flex flex-col gap-2 px-4 pt-4">
                    <h1 className="text-4xl font-bold">Poyectos y Casos de estudio</h1>
                    <p>
                        Selección de proyectos donde mi creaividad y experiencia se combinan para brindar
                        solucionesque conectan a los usuarios con las marcas de manera efectiva y de alto valor.
                    </p>
                </div>
                <div className="flex flex-col gap-4">
                    {ProjectData.projects.map((project, index) => (
                        <CardProject 
                            key={index}
                            title={project.name}
                            description={project.description}
                            link={project.links.live || project.links.repo}
                        />
                    ))}

                </div>
            </div>
        </>
    )
}
export default Projects