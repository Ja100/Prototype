import Team  from "../assets/team.webp";

export default function About() {
    return (
        <section className="about-section flex justify-center items-center bg-[#9DA2D6]/55 min-h-[50vh] py-10 md:py-0">
            <div className="about-container w-[92%] sm:w-[85%] md:w-[65%] flex flex-col md:flex-row gap-6 md:gap-x-10 items-center">
                <div className="about-image w-full max-w-md ">
                    <img src={Team} alt="Team"
                        className="w-full h-56 sm:h-64 md:h-80 rounded-lg object-cover" />
                </div>
                <div className="about-text w-full flex flex-col justify-center gap-3 sm:gap-4 p-2 sm:p-5">
                    <h2 className="text-2xl sm:text-3xl font-bold text-center md:text-left">About Us</h2>
                    <p className="text-base sm:text-lg leading-tight text-center md:text-left">
                        Magic Guards is a prominent Burundian quartet of illusionists and street magicians known for pioneering modern magic across Burundi and East Africa. Performing at cultural venues like the Institut Français du Burundi and on regional television, they captivate audiences with mind-bending sleight-of-hand, mentalism, and visual tricks.
                    </p>
                    <p className="text-base sm:text-lg leading-relaxed text-center md:text-left">
                        Often misunderstood by locals as witchcraft, the group actively educates the public that their performances rely purely on psychological misdirection, practice, and the art of illusion.
                    </p>
                </div>
            </div>
        </section>
    )
}
