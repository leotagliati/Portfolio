import { useLocation, useNavigate } from "react-router-dom";
import scrollToSection from "./home/scrollToSection";

const links = [
    { id: "sobre", label: "Sobre" },
    { id: "projects", label: "Projetos" },
    { id: "contato", label: "Contato" },
];

function SiteNav() {
    const { pathname } = useLocation();
    const navigate = useNavigate();
    const onHome = pathname === "/";

    const goTo = (id) => {
        if (onHome) {
            id ? scrollToSection(id) : window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
            navigate("/", { state: id ? { scrollTo: id } : null });
        }
    };

    return (
        <nav aria-label="Principal" className="sticky top-0 z-20 bg-night/85 backdrop-blur border-b border-night-line font-inter">
            <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center sm:justify-start gap-2 px-[max(5vw,16px)] py-2.5">
                <button onClick={() => goTo(null)} className="w-full sm:w-auto sm:mr-auto text-center font-pixelify text-xl text-moon">
                    Léo Tagliati
                </button>
                {links.map((l) => (
                    <button key={l.id} onClick={() => goTo(l.id)} className="px-3 py-2.5 rounded-lg text-mute hover:text-ink hover:bg-night-card">
                        {l.label}
                    </button>
                ))}
            </div>
        </nav>
    );
}
export default SiteNav;
