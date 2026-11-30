const facts = ["Jogos 2D e 3D", "Liderança de equipe", "Também desenho pixel art"];

function AboutSection() {
    return (
        <section id="sobre" className="band">
            <div className="max-w-6xl mx-auto grid gap-[clamp(24px,4vw,56px)] items-center justify-items-center text-center sm:grid-cols-[200px_minmax(0,1fr)] sm:justify-items-start sm:text-left">
                <img src="img/profileImage.png" alt="Foto do Léo"
                    className="w-[150px] sm:w-[200px] aspect-square rounded-full object-cover border-4 border-lilac bg-night-card" />
                <div>
                    <h2 className="section-title">Olá, eu sou o Léo</h2>
                    <p className="max-w-[62ch] text-mute mb-3">
                        Sou engenheiro de software no Brasil, focado em <strong className="text-ink">desenvolvimento de jogos</strong> e <strong className="text-ink">sistemas backend</strong>. Nos jogos, gosto da parte que o jogador sente: sistemas de combate, física e o ritmo de uma fase. No backend, gosto de APIs bem desenhadas e de bancos que não viram gargalo.
                    </p>
                    <p className="max-w-[62ch] text-mute mb-3">
                        Já liderei uma equipe pequena do conceito até a build final, cuidando de código, arte e testes ao mesmo tempo.
                    </p>
                    <ul className="mt-4 flex flex-wrap justify-center sm:justify-start gap-x-6 gap-y-2 text-ink">
                        {facts.map((f) => <li key={f}><span className="text-lilac">▸ </span>{f}</li>)}
                    </ul>
                </div>
            </div>
        </section>
    );
}
export default AboutSection;
