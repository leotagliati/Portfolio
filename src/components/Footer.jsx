function Footer() {
    const actualYear = new Date().getFullYear();
    return (
        <p className="font-pixelify text-cream-leo">&copy; {actualYear} Meu portfólio</p>
    );
}
export default Footer
