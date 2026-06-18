import Navbar from "../components/Navbar";

import { FaInstagram, FaTwitter, FaLinkedin, FaGlobe } from "react-icons/fa";

export default function Writer() {
    const writers = [
        {
            id: 1,
            name: "Elena Rostova",
            role: "Rituals Writer",
            image:
                "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
            bio: "Wellness writer and meditation guide helping millions find peace in the chaos.",
            instagram: "#",
            twitter: "#",
            linkedin: "#",
            website: "#",
        },
        {
            id: 2,
            name: "James Carter",
            role: "Senior Writer",
            image:
                "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
            bio: "Focused on mindful productivity and intentional living for modern professionals.",
            instagram: "#",
            twitter: "#",
            linkedin: "#",
            website: "#",
        },
        {
            id: 3,
            name: "Sophia Lee",
            role: "Health Contributor",
            image:
                "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
            bio: "Helping readers build healthier habits through simple daily routines.",
            instagram: "#",
            twitter: "#",
            linkedin: "#",
            website: "#",
        },
        {
            id: 4,
            name: "Michael Brown",
            role: "Lifestyle Blogger",
            image:
                "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGVyc29ufGVufDB8fDB8fHww",
            bio: "Sharing practical advice on mindful living and personal growth.",
            instagram: "#",
            twitter: "#",
            linkedin: "#",
            website: "#",
        },
        {
            id: 5,
            name: "Emma Wilson",
            role: "Mental Wellness Writer",
            image:
                "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
            bio: "Exploring mindfulness, emotional balance, and healthy relationships.",
            instagram: "#",
            twitter: "#",
            linkedin: "#",
            website: "#",
        },
        {
            id: 6,
            name: "Daniel Scott",
            role: "Guest Author",
            image:
                "https://images.unsplash.com/photo-1504593811423-6dd665756598?w=400",
            bio: "Writing about self-improvement, creativity, and meaningful work.",
            instagram: "#",
            twitter: "#",
            linkedin: "#",
            website: "#",
        },
    ];

    return (
        <>
            <Navbar />

            <main className="min-h-screen pt-28 pb-20 px-4  bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300">
                <div className="text-center  ">
                    <h1 className="text-4xl font-serif font-bold text-green-500 transition-colors dark:text-white">
                        Meet Our Writers
                    </h1>

                    <p className="mt-3 max-w-2xl mx-auto text-slate-500 dark:text-slate-400 text-md">
                        The passionate minds behind our stories, insights, and wellness content.
                    </p>
                </div>

                <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3 pt-28 pb-11 px-4 max-w-7xl mx-auto">
                    {writers.map((writer) => (
                        <div
                            key={writer.id}
                            className="bg-slate-50 dark:bg-slate-900 border border-green-200 dark:border-slate-800 rounded-[32px] p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
                        >
                            <div className="flex justify-center">
                                <div className="p-1 rounded-full border-2 border-green-500">
                                    <img
                                        src={writer.image}
                                        alt={writer.name}
                                        className="w-28 h-28 rounded-full object-cover"
                                    />
                                </div>
                            </div>

                            <h2 className="mt-6 text-2xl font-serif font-bold text-slate-900 dark:text-white">
                                {writer.name}
                            </h2>

                            <p className="mt-2 uppercase tracking-[3px] text-slate-400 text-sm font-medium">
                                {writer.role}
                            </p>

                            <p className="mt-4 text-slate-500 dark:text-slate-400 leading-8">
                                {writer.bio}
                            </p>

                            <div className="flex justify-center gap-4 mt-4">
                                <a
                                    href={writer.instagram}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="p-2 rounded-full bg-pink-50 hover:bg-pink-100 transition dark:bg-slate-900 dark:hover:bg-transparent transition-transform duration-200 hover:scale-115"
                                >
                                    <FaInstagram size={18} />
                                </a>

                                <a
                                    href={writer.twitter}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="p-2 rounded-full bg-sky-50 hover:bg-sky-100 transition dark:bg-slate-900  dark:hover:bg-transparent transition-transform duration-200 hover:scale-115"
                                >
                                    <FaTwitter size={18} />
                                </a>

                                <a
                                    href={writer.linkedin}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="p-2 rounded-full bg-blue-50 hover:bg-blue-100 transition dark:bg-slate-900  dark:hover:bg-transparent transition-transform duration-200 hover:scale-115"
                                >
                                    <FaLinkedin size={18} />
                                </a>

                                <a
                                    href={writer.website}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="p-2 rounded-full bg-green-50 hover:bg-green-100 transition dark:bg-slate-900  dark:hover:bg-transparent transition-transform duration-200 hover:scale-115"
                                >
                                    <FaGlobe size={18} />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </main>

            
        </>
    );
}