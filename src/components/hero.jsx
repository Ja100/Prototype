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
        <section className={`hero-section relative w-full min-h-110px md:h-130 flex flex-col md:flex-row items-center bg-[#FAF6EE] px-4 pt-24 pb-8 md:pt-28 ${className}`}>
            <article className="hero-banner w-full md:w-auto">
                <div className="banner-slides absolute inset-x-0 top-0 md:inset-x-auto md:inset-y-0 md:right-0 w-full md:w-[62%] h-64 sm:h-72 md:h-full">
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

            <article className="hero-text flex flex-col justify-center items-center w-full md:w-[65%] h-full px-2 sm:px-4 md:px-8 pt-40 sm:pt-48 md:pt-0 text-center md:text-left">
                <div className="relative z-10 max-w-xl space-y-3 sm:space-y-5">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2 sm:mb-4 leading-tight">MAGIC GUARDS: 
                        <span className="block text-[#F9A826] text-2xl sm:text-3xl md:text-4xl"> Revealing The Extraordinary!</span>
                    </h1>
                    <p className="text-base sm:text-lg md:text-xl mb-4 sm:mb-6">
                        {BannerSlides[currentSlide]?.text}
                    </p>
                </div>
            </article>
            </section>
    )
}