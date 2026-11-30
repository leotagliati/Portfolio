function ContactSection() {
    return (
        <section id="contato" className="band bg-night-2">
            <div className="max-w-3xl mx-auto text-center">
                <h2 className="section-title">Vamos conversar</h2>
                <p className="mx-auto max-w-[48ch] text-mute mb-6">
                    Estou aberto a vagas e projetos em jogos e backend. Me chame no LinkedIn ou veja meu código no GitHub.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                    <a className="btn" href="https://www.linkedin.com/in/leotagliati/" target="_blank" rel="noopener noreferrer">Abrir LinkedIn</a>
                    <a className="btn btn-ghost" href="https://github.com/leotagliati" target="_blank" rel="noopener noreferrer">Ver GitHub</a>
                </div>
            </div>
        </section>
    );
}
export default ContactSection;
