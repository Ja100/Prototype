import AddressBar from "../components/address-bar";
import Navbar from "../components/navbar";
import Hero from "../components/hero";
import About from "../components/about";
import Illusionists from "../components/illusionists";
import Footer from "../components/footer";
export default function Home() {
    return (
        <main className="flex flex-col items-center justify-center w-full h-fit  bg-slate-100">
            <AddressBar />
            <Navbar />
            <Hero className="-mt-20 md:-mt-auto"/>
            <About />
            <Illusionists />
            <Footer />
        </main>
    );
}