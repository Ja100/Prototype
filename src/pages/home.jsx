import Navbar from "../components/navbar";
import Hero from "../components/hero";
import About from "../components/about";
import Illusionists from "../components/illusionists";
export default function Home() {
    return (
        <main className="flex flex-col items-center justify-center w-full h-full bg-slate-100">
            <Navbar />
            <Hero className="-mt-20 md:-mt-auto"/>
            <About />
            <Illusionists />
        </main>
    );
}