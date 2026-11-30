const skills = [
    {
        title: "Jogos",
        text: "Projetos 2D e 3D em Unity, com foco em gameplay, física e narrativa interativa. Arte em pixel art e modelagem quando o projeto pede.",
        tags: ["Unity", "C#", "Aseprite", "Blender"],
    },
    {
        title: "Backend",
        text: "APIs e serviços em Java e C#, com bancos MySQL e atenção a arquitetura escalável desde o começo.",
        tags: ["Java", "C#", "MySQL", "APIs REST"],
    },
    {
        title: "Web",
        text: "Interfaces em React com Tailwind CSS, responsivas e com animação onde ela ajuda, como o parallax deste site.",
        tags: ["React", "Tailwind CSS", "HTML/CSS"],
    },
];

function SkillsSection() {
    return (
        <section className="band bg-night-2" aria-labelledby="h-stack">
            <div className="max-w-6xl mx-auto">
                <h2 id="h-stack" className="section-title">O que eu faço</h2>
                <div className="mt-2 grid gap-5 lg:grid-cols-3">
                    {skills.map((s) => (
                        <article key={s.title} className="flex flex-col bg-night-card border border-night-line rounded-2xl p-6">
                            <h3 className="font-pixelify text-[22px] text-moon mb-2">{s.title}</h3>
                            <p className="text-mute mb-4">{s.text}</p>
                            <ul className="mt-auto flex flex-wrap gap-1.5">
                                {s.tags.map((t) => <li key={t} className="chip">{t}</li>)}
                            </ul>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
export default SkillsSection;
