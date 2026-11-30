function Footer() {
    const actualYear = new Date().getFullYear();
    return (
        <footer className="border-t border-night-line px-[max(5vw,16px)] py-6 text-sm text-mute font-inter">
            <div className="max-w-6xl mx-auto flex flex-wrap justify-between gap-2">
                <span>© {actualYear} Léo Tagliati</span>
                <span>Feito com React e Tailwind CSS</span>
            </div>
        </footer>
    );
}
export default Footer
