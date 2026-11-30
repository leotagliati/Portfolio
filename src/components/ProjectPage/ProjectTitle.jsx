import { useState } from "react";

function ProjectTitle({ id, studioId, title }) {
    const [titleImgFailed, setTitleImgFailed] = useState(false);
    const imgPathLogo = `img/${studioId}-icon.png`;
    const imgTitlePath = `img/title-${id}.png`;

    return (
        <div className="w-1/3 border-y border-black  bg-gradient-to-b from-dark-gray-navy to-black-navy grid md:grid-rows-2 gap-6 p-4 justify-center">
            {titleImgFailed ?
                <h1 className="py-8 text-center text-5xl text-cream-leo font-pixelify">{title}</h1>
                :
                <img src={imgTitlePath} alt={title} onError={() => setTitleImgFailed(true)} className="py-8" />
            }
            {studioId != null ?
                <div className="grid grid-cols-2 md:py-8 md:px-6">
                    <img src={imgPathLogo} alt="" />
                    <p className="text-center text-clay-navy md:text-2xl md:mt-8 h-20">Desenvolvido por <span className="block font-extrabold">{formatStudioName(studioId)}</span></p>
                </div>
                :
                <div className="grid grid-cols-2 py-8 px-6">
                    <img src="img/profileImage.png" alt="" className="md:h-32" />
                    <p className="text-center text-clay-navy md:text-2xl md:mt-8 h-20">Desenvolvido por <span className="block font-extrabold">mim</span></p>
                </div>
            }
        </div>
    );
}
export default ProjectTitle;

function formatStudioName(id) {
    return id
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}
