import {useState, useEffect} from "react";

import { BannerSlides } from "../data/data";


export default function Hero( { className=""}) {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        if (!BannerSlides.length) return;
        const interval = setInterval(() => {
            setCurrentSlide((prevSlide) => (prevSlide + 1) % BannerSlides.length);
        }, 5000); // Change slide every 5 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <section className={`hero-section relative w-full min-h-110px md:h-130 flex items-center bg-[#FAF6EE] px-4 pt-24 pb-8 md:pt-28 ${className}`}>
            <article className="hero-banner">
                <div className="banner-slides absolute inset-y-0 right-0 w-full md:w-[62%] h-64 md:h-full">
                    {BannerSlides.map((slide) => (
                        <img key={slide.id} src={slide.image} alt={slide.title}
                            className={`absolute w-full h-full inset-0 object-cover transition-opacity duration-1000 ease-in-out 
                                ${currentSlide === BannerSlides.indexOf(slide) ? 'opacity-100' : 'opacity-0'}`} />
                    ))}
                    <div className="absolute inset-0 bg-linear-to-r from-[#FAF6EE] via-[#FAF6EE]/10 to-transparent" />
        {/* Mobile bottom fade so text stays readable on small screens */}
                    <div className="absolute inset-0 bg-linear-to-t from-[#FAF6EE] via-transparent to-transparent" />
                </div>
            </article>

            <article className="hero-text flex flex-col justify-center items-center md:w-[65%] h-full px-4 md:px-8">
                <div className="relative z-10 max-w-xl space-y-5">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">MAGIC GUARDS: 
                        <span className="block text-[#F9A826] text-3xl md:text-4xl"> Revealing The Extraordinary!</span>
                    </h1>
                    <p className="text-lg md:text-xl mb-6">
                        {BannerSlides[currentSlide]?.text}
                    </p>
                </div>
            </article>
            </section>
    )
}