import Navbar from "../components/navbar";
import Hero from "../components/hero";
import About from "../components/about";
import Illusionists from "../components/illusionists";
export default function Home() {
    return (
        <main className="">
            <Navbar />
            <Hero />
            <About />
            <Illusionists />
        </main>
    );
}