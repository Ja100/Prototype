import Team  from "../assets/team.webp";

export default function About() {
    return (
        <section className="about-section flex justify-center items-center gap-6 bg-[#9DA2D6] min-h-[60vh] py-16">
            <div className="about-container flex flex-col md:flex-row justify-center items-center gap-6 p-4">
                <div className="about-image w-full max-w-md ">
                    <img src={Team} alt="Team"
                        className="w-full h-64 md:h-80 rounded-lg object-cover" />
                </div>
                <div className="about-text w-[40%] flex flex-col justify-center  gap-4 p-5">
                    <h2 className="text-3xl font-bold">About Us</h2>
                    <p className="text-lg  leading-tight">
                        Magic Guards is a prominent Burundian quartet of illusionists and street magicians known for pioneering modern magic across Burundi and East Africa. Performing at cultural venues like the Institut Français du Burundi and on regional television, they captivate audiences with mind-bending sleight-of-hand, mentalism, and visual tricks.
                    </p>
                    <p className="text-lg leading-relaxed">
                        Often misunderstood by locals as witchcraft, the group actively educates the public that their performances rely purely on psychological misdirection, practice, and the art of illusion.
                    </p>
                </div>
            </div>
        </section>
    )
}
