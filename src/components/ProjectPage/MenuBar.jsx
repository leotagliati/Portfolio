import { Link } from "react-router-dom";

const itemClass = "block w-48 h-24 text-center hover:text-clay-navy hover:bg-gray-navy duration-200 text-gray-400";

function MenuBar() {
    return (
        <div className=" w-full py-8 h-20 bg-black-navy overflow-hidden">
            <nav className="bg-dark-gray-navy rounded-3xl my-3 sm:mx-32 md:mx-52 h-16 text-2xl flex flex-row justify-center relative z-1 overflow-hidden">
                <Link to="/" className={itemClass}>Início</Link>
                <Link to="/" state={{ scrollTo: "projects" }} className={itemClass}>Projetos</Link>
                <Link to="/contact" className={itemClass}>Contato</Link>
            </nav>
        </div>
    );
}
export default MenuBar;
