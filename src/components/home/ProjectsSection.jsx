import { Link } from "react-router-dom";

const projects = [
    {
        id: "sword-of-obsessia",
        title: "Sword of Obsessia",
        role: "Líder de equipe e gameplay · Pluma Studios",
        text: "Jogo de masmorra sobre um cavaleiro com uma espada amaldiçoada, onde dados decidem o destino. Fiz o combate, buffs e debuffs, a masmorra e coordenei a equipe de 4 pessoas.",
        tags: ["Unity", "C#", "Pixel art", "Equipe de 4"],
    },
    {
        id: "fantasy-char-creator",
        title: "Medieval Character Creator",
        role: "Projeto solo",
        text: "Criador de personagens com visualização em tempo real: aparência, classe e vestimentas mudam na hora. Cliente-servidor com banco MySQL.",
        tags: ["Cliente-servidor", "MySQL", "UI"],
    },
    {
        id: "website-portfolio",
        title: "Website Portfolio",
        role: "Projeto solo",
        text: "Este site: React com Tailwind, parallax em camadas e páginas de projeto para cada trabalho.",
        tags: ["React", "Tailwind CSS", "Vite"],
    },
];

function ProjectsSection() {
    return (
        <section id="projects" className="band" aria-labelledby="h-proj">
            <div className="max-w-6xl mx-auto">
                <h2 id="h-proj" className="section-title">Projetos</h2>
                <div className="grid gap-6 md:grid-cols-2">
                    {projects.map((p) => (
                        <Link key={p.id} to={`/${p.id}`}
                            className="group flex flex-col bg-night-card border border-night-line rounded-2xl overflow-hidden transition hover:-translate-y-1 hover:border-lilac motion-reduce:transition-none">
                            <img src={`img/${p.id}-coverImage.png`} alt="" className="w-full aspect-video object-cover [image-rendering:pixelated]" />
                            <div className="flex flex-col flex-1 gap-2.5 px-[22px] pt-5 pb-6">
                                <h3 className="font-pixelify text-2xl text-ink">{p.title}</h3>
                                <span className="text-sm font-semibold text-moon">{p.role}</span>
                                <p className="text-mute">{p.text}</p>
                                <ul className="flex flex-wrap gap-1.5">
                                    {p.tags.map((t) => <li key={t} className="chip text-ink">{t}</li>)}
                                </ul>
                                <span className="mt-auto pt-2 font-semibold text-ink group-hover:text-moon">Ver projeto →</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
export default ProjectsSection;
