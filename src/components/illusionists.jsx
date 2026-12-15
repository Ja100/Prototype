import { Performers } from "../data/data";
import { Swords } from "lucide-react"; 
export default function Illusionists() {
    return (
        <section className="illusionists-section flex flex-col justify-center items-center gap-6 bg-[#F1F1F1] min-h-[80vh] py-16">
            <div className="text-container flex  flex-wrap max-w-7xl mx-auto flex-col justify-center items-center gap-4">
                <Swords className="w-8 h-8 text-[#B45309] drop-shadow-sm" />
                <h2 className="text-4xl font-henny text-center">MEET THE GUARDS</h2>
                <p className="text-center font text-gray-600 max-w-xl">
                 Tricks and captivating performances. Get to know the masters behind the magic!
                </p>
            </div>
            <div className="illusionists-container flex flex-col md:flex-row justify-center items-center gap-6 p-4">
                {Performers.map((performer, index) => (
                    <div key={index} className="illusionist-card w-75 flex flex-col justify-center items-center gap-4 p-4 bg-white rounded-lg shadow-md">
                        <img src={performer.image} alt={performer.name} className="w-full h-70 object-cover rounded-lg transition-transform duration-700 hover:scale-105" />
                        <h3 className="text-xl font-bold">{performer.name}</h3>
                        <p className="text-center text-md text-gray-600">{performer.specialty}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}
