import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import projects from "../data/projects";
import SiteNav from "../components/SiteNav";
import Footer from "../components/Footer";
import Parallax from "../components/Parallax";

function ProjectHero({ project }) {
    const background = useRef(null);
    const [titleImgFailed, setTitleImgFailed] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            if (background.current) background.current.style.transform = `translateY(${window.scrollY * 0.4}px)`;
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header className="relative min-h-[460px] h-[min(70vh,640px)] overflow-hidden bg-mountain-purple">
            {project.useSiteParallax ? (
                <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[max(100%,1100px)]" aria-hidden="true">
                    <Parallax />
                </div>
            ) : project.background && (
                <img ref={background} src={project.background} alt="" aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover [image-rendering:pixelated] will-change-transform" />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-night/30 via-night/50 to-night" />
            <div className="absolute inset-x-0 bottom-0 px-[max(5vw,16px)] pb-[clamp(32px,6vh,64px)] text-center">
                {project.titleImage && !titleImgFailed ? (
                    <h1>
                        <img src={project.titleImage} alt={project.title} onError={() => setTitleImgFailed(true)}
                            className="mx-auto max-h-40 max-w-[min(90%,560px)] object-contain [image-rendering:pixelated] drop-shadow-[0_4px_0_#3b1f73]" />
                    </h1>
                ) : (
                    <h1 className="font-pixelify text-moon leading-tight text-[clamp(36px,7vw,72px)] [text-shadow:0_4px_0_#3b1f73]">{project.title}</h1>
                )}
                <p className="mt-4 font-semibold text-moon">{project.role}</p>
                <ul className="mt-4 flex flex-wrap justify-center gap-1.5">
                    {project.tags.map((t) => <li key={t} className="chip text-ink">{t}</li>)}
                </ul>
                {project.links?.length > 0 && (
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                        {project.links.map((l, i) => (
                            <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className={i === 0 ? "btn" : "btn btn-ghost"}>
                                {l.label} ↗
                            </a>
                        ))}
                    </div>
                )}
            </div>
        </header>
    );
}

function Media({ project }) {
    if (project.video) {
        return (
            <iframe src={project.video} title={`Vídeo de ${project.title}`} className="w-full aspect-video rounded-2xl border border-night-line"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
        );
    }
    if (project.image) {
        return <img src={project.image} alt="" className="w-full rounded-2xl border border-night-line [image-rendering:pixelated]" />;
    }
    return null;
}

function TeamMember({ name, id }) {
    return (
        <li className="flex flex-col items-center gap-2 w-24">
            <img src={`img/UsersIcons/${id}-icon.png`} alt=""
                onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "img/UsersIcons/default-user-icon.png"; }}
                className="w-16 h-16 rounded-full object-cover border-2 border-lilac bg-night" />
            <span className="text-sm text-ink text-center">{name}</span>
        </li>
    );
}

function ProjectPage() {
    const { projectId } = useParams();
    const index = projects.findIndex((p) => p.id === projectId);
    const project = projects[index];

    useLayoutEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }, [projectId]);

    if (!project) return <Navigate to="/" replace />;

    const next = projects[(index + 1) % projects.length];

    return (
        <div className="bg-night text-ink font-inter leading-relaxed min-h-screen">
            <SiteNav />
            <ProjectHero key={project.id} project={project} />

            <main>
                <section className="band">
                    <div className="max-w-6xl mx-auto grid gap-[clamp(32px,5vw,64px)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] items-start">
                        <div>
                            <h2 className="section-title">{project.descriptionTitle}</h2>
                            <p className="text-mute text-lg max-w-[62ch]">{project.description}</p>

                            <h2 className="section-title mt-12">{project.listTitle}</h2>
                            <p className="text-mute mb-4">{project.listIntro}</p>
                            <ul className="space-y-3 max-w-[62ch]">
                                {project.list.map((item) => (
                                    <li key={item} className="flex gap-2 text-ink">
                                        <span className="text-lilac shrink-0">▸</span><span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="space-y-6">
                            <Media project={project} />
                            <div className="bg-night-card border border-night-line rounded-2xl p-6">
                                {project.studio ? (
                                    <div className="flex items-center gap-4 mb-6">
                                        <img src={project.studio.logo} alt="" className="w-14 h-14 object-contain" />
                                        <p className="text-mute">Desenvolvido por <strong className="block text-ink">{project.studio.name}</strong></p>
                                    </div>
                                ) : project.credit ? (
                                    <p className="text-mute mb-6">{project.credit}</p>
                                ) : (
                                    <p className="text-mute mb-6">Desenvolvido por <strong className="text-ink">mim</strong>, do começo ao fim.</p>
                                )}
                                <h3 className="font-pixelify text-[22px] text-moon mb-4">Equipe</h3>
                                <ul className="flex flex-wrap gap-4">
                                    {project.team.map((m) => <TeamMember key={m.id} {...m} />)}
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {project.gallery.length > 0 && (
                    <section className="band bg-night-2" aria-labelledby="h-gallery">
                        <div className="max-w-6xl mx-auto">
                            <h2 id="h-gallery" className="section-title">Galeria</h2>
                            <div className="grid gap-6 md:grid-cols-2">
                                {project.gallery.map((src, i) => (
                                    <img key={src} src={src} alt="" className={`w-full rounded-2xl border border-night-line [image-rendering:pixelated] ${i === 0 && project.gallery.length % 2 === 1 ? "md:col-span-2" : ""}`} />
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                <section className="band">
                    <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
                        <Link to="/" state={{ scrollTo: "projects" }} className="btn btn-ghost">← Todos os projetos</Link>
                        <Link to={`/${next.id}`} className="btn">Próximo: {next.title} →</Link>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
export default ProjectPage;
