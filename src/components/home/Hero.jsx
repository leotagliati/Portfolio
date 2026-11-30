import Parallax from "../Parallax";
import SocialLinks from "./SocialLinks";
import scrollToSection from "./scrollToSection";

function Hero() {
    return (
        <header className="relative h-[min(88vh,760px)] min-h-[520px] overflow-hidden bg-mountain-purple">
            <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[max(100%,1100px)]" aria-hidden="true">
                <Parallax />
            </div>
            <div className="absolute inset-x-0 bottom-0 pt-20 px-[max(5vw,16px)] pb-[clamp(40px,8vh,80px)] text-center bg-gradient-to-b from-transparent via-night/75 to-night/90">
                <h1 className="font-pixelify text-moon leading-tight text-[clamp(40px,8vw,84px)] [text-shadow:0_4px_0_#3b1f73]">Léo Tagliati</h1>
                <p className="mx-auto mt-3 mb-6 max-w-[36ch] text-[clamp(17px,2.2vw,21px)] text-ink">
                    Engenheiro de software. Crio jogos em Unity e sistemas backend em Java e C#.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                    <button className="btn" onClick={() => scrollToSection("projects")}>Ver projetos</button>
                    <button className="btn btn-ghost" onClick={() => scrollToSection("contato")}>Falar comigo</button>
                </div>
                <div className="mt-5">
                    <SocialLinks />
                </div>
            </div>
        </header>
    );
}
export default Hero;
