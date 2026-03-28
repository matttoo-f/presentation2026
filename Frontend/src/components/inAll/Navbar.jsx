import { Link } from "react-router-dom"
import { LuMessageSquare } from "react-icons/lu";
import { GrProjects } from "react-icons/gr";
import { GrHomeOption } from "react-icons/gr";

const Navbar = ( ) => {
    return (
        <>
            <nav className="bottom-0 fixed z-50 bg-[#545454] w-full h-[100px] flex justify-around items-center">
                <Link to="/" className="text-2xl font-bold text-[#CFCFCF]"><GrHomeOption /></Link>
                <Link to="/projects" className="text-2xl font-bold text-[#CFCFCF]"><GrProjects /></Link>
                <Link to="/messages" className="text-2xl font-bold text-[#CFCFCF]"><LuMessageSquare /></Link>
            </nav>
        </>
    )
}

export default Navbar