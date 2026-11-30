function ImageGallery({ images = [] }) {
    if (images.length === 0) return null;

    return (
        <div className=" bg-dark-purple-leo w-full pb-12">
            <div className="pb-1 pt-8 border-b-4 sm:mx-52 md:mx-64 lg:mx-96">
                <h1 className="text-center text-6xl text-clay-navy font-bold font-inter">Galeria</h1>
            </div>
            <div className="py-12 grid gap-16 md:grid-cols-2 px-12">
                {images.map((src) => (
                    <img key={src} src={src} alt="" className={`w-full border-4 rounded-xl ${images.length === 1 ? "md:col-span-2" : ""}`} />
                ))}
            </div>
        </div>
    );
}
export default ImageGallery;
