import React from 'react';
import { AuroraText } from '../../ui/aurora-text';
import Image from 'next/image';
import ProjectOne from '../../../assets/project/project-one.webp';
import ProjectTwo from '../../../assets/project/project-two.webp';
import ProjectThree from '../../../assets/project/project-three.webp';
import ProjectFour from '../../../assets/project/project-four.webp';
import ProjectFive from '../../../assets/project/project-five.webp';
import ProjectSix from '../../../assets/project/project-six.webp';
import { Card } from '../../ui/card';
import { MagicCard } from '../../ui/magic-card';
import { InteractiveHoverButton } from '../../ui/interactive-hover-button';
import { ShinyButton } from '../../ui/shiny-button';
import Link from 'next/link';

const Project = () => {
    const projects = [
        {
            title: 'Glass & Lens',
            image: ProjectOne,
            alt: 'Modern eCom project - Infinoz',
            techs: ['Next Js', 'Tailwind Css', 'Mongodb', 'Express Js', 'Firebase', 'Stripe', 'GraphQL'],
            link: 'https://myglassshop.vercel.app/',
        },
        {
            title: 'Khidmot',
            image: ProjectTwo,
            alt: 'Laravel eCom project - Infinoz',
            techs: ['PHP', 'Laravel', 'Bootstrap', 'Mysql', 'Jquery', 'Firebase', 'Gateway'],
            link: 'https://khidmot.com/',
        },
        {
            title: 'Osaka Education',
            image: ProjectThree,
            alt: 'Education LMS project - Infinoz',
            techs: ['Wordpress', 'Joomla', 'Bootstrap', 'Mysql', 'Jquery', 'Firebase', 'Gateway'],
            link: 'https://osakaeducation.com/',
        },
        {
            title: 'Ascent Health',
            image: ProjectFour,
            alt: 'Healthcare Center project - Infinoz',
            techs: ['Wordpress', 'Joomla', 'Bootstrap', 'Mysql', 'Jquery', 'Firebase', 'Gateway'],
            link: 'https://ascent-health.com/',
        },
        {
            title: 'IGS School',
            image: ProjectFive,
            alt: 'School Management System project - Infinoz',
            techs: ['PHP', 'Laravel', 'Bootstrap', 'Mysql', 'Jquery', 'Firebase', 'Gateway'],
            link: 'https://igs.edu.bd/',
        },
        {
            title: 'CornQ',
            image: ProjectSix,
            alt: 'Domain Hosting Service project - Infinoz',
            techs: ['Next Js', 'Tailwind Css', 'Mongodb', 'Express Js', 'Firebase', 'Stripe', 'GraphQL'],
            link: 'https://cornq.com/',
        },
    ];

    return (
        <section className="relative z-20 flex-col justify-center text-center mt-20 md:-mt-10">
            <div className="flex items-center justify-center">
                <ShinyButton>Projects</ShinyButton>
            </div>
            <h1 className="text-3xl font-bold tracking-tighter md:text-[40px] lg:text-[40px] text-center py-5">
                <AuroraText colors={["#1a69c0", "#00bba9", "#f66c12", "#1a69c0"]}>Our Projects</AuroraText>
            </h1>
            <p className="text-sm sm:text-base lg:text-lg md:text-lg font-light text-gray-300 text-center">Check out some of our recent work and case studies.</p>

            <div className="grid gap-5 sm:gap-5 lg:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-8 sm:mt-10">
                {projects.map((p) => (
                    <Card key={p.title} className="p-0 w-full shadow-none border border-gray-700">
                        <MagicCard
                            gradientColor="#262626"
                            gradientFrom="#f66c12"
                            gradientTo="#36A4DA"
                            className="backdrop-blur-lg bg-transparent"
                        >
                            <div className="p-5">
                                <div className="h-[200px] overflow-hidden">
                                    <Image
                                        src={p.image}
                                        width={200}
                                        height={200}
                                        alt={p.alt}
                                        className="h-full w-full object-cover rounded-md"
                                    />
                                </div>
                                <h1
                                    className="text-base md:text-base font-bold py-5"
                                    itemProp="name"
                                    data-google-rank-keyword="Custom Web Development"
                                >
                                    {p.title}
                                </h1>
                                {/* <div className="flex gap-2 flex-wrap justify-center items-center">
                                    {p.techs.map((t) => (
                                        <button key={t} className="rounded border border-gray-700 text-xs md:text-sm px-2.5 py-0.5">
                                            {t}
                                        </button>
                                    ))}
                                </div> */}
                                <div className="-mt-1">
                                    <Link href={p.link} target="_blank" rel="">
                                        <button className="text-sm border backdrop-blur-sm bg-gray-50/[.10] hover:bg-gray-50/[.15] border-gray-700 hover:border-gray-600 cursor-pointer text-gray-200 hover:text-gray-200 rounded-md font-normal px-4 py-1.5 hover:translate-y-[-2px] transition-all duration-300">Live Preview</button>
                                    </Link>
                                </div>
                            </div>
                        </MagicCard>
                    </Card>
                ))}
            </div>
        </section>
    );
};

export default Project;