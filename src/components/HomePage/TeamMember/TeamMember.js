import React from 'react';
import { AuroraText } from '../../ui/aurora-text';
import './team.css'
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import shakilImage from '../../../assets/team/shakil.webp'
import mehediImage from '../../../assets/team/mehedi.webp'
import mohonImage from '../../../assets/team/mohon.webp'
import limanImage from '../../../assets/team/liman.webp'
import Image from 'next/image';
import Link from 'next/link';
import { motion } from "framer-motion";
import { ShinyButton } from '../../ui/shiny-button';


const TeamMember = () => {
    const teamMembers = [
        { id: '1', name: 'Sakib Hasan', title: 'CEO & FOUNDER', image: shakilImage, links: { github: '#', linkedin: '#', twitter: '#' } },
        { id: '2', name: 'Shakil Ahmed', title: 'CTO & CO-FOUNDER', image: shakilImage, links: { github: '#', linkedin: 'https://www.linkedin.com/in/beshakil/', twitter: '#' } },
        { id: '3', name: 'Mehedi Hassan', title: 'BD Manager & CO-FOUNDER', image: mehediImage, links: { github: '#', linkedin: 'https://www.linkedin.com/in/mehedi-hassan-361777238/', twitter: '#' } },
        { id: '4', name: 'Mohon Roy', title: 'CMO & CO-FOUNDER', image: mohonImage, links: { github: '#', linkedin: 'https://www.linkedin.com/in/mohan-roy-0a96021b9/', twitter: '#' } },
        { id: '5', name: 'Liman Haldar', title: 'Business Development', image: limanImage, links: { github: '#', linkedin: 'https://www.linkedin.com/in/limanhalder/', twitter: '' } },
        { id: '6', name: 'Fatema Akter Mim', title: 'Business Development Analyst', image: shakilImage, links: { github: '#', linkedin: 'https://www.linkedin.com/in/rumi-akter-1b4618216/', twitter: '#' } },
    ];

    return (
        <div className="relative z-20 flex w-full flex-col items-center justify-center overflow-hidden mt-32">
            <div className="flex items-center justify-center pb-5">
                <ShinyButton>MEET THE TEAM</ShinyButton>
            </div>
            <h1 className="text-3xl font-bold tracking-tighter md:text-[40px] lg:text-[40px] text-center pb-10">
                <AuroraText
                    colors={['#1a69c0', '#00bba9', '#f66c12', '#1a69c0']}
                >Our Dedicated Team
                </AuroraText>
            </h1>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-10 w-full'>
                {teamMembers.map(({ id, name, title, image, links }) => (
                    <div key={id} className="flex items-center gap-4 md:gap-5 p-3 md:p-4 rounded-lg backdrop-blur-sm bg-gray-50/[.10] hover:bg-gray-50/[.15] border border-gray-700 transition-all duration-500 ease-in-out hover:scale-[1.02] hover:shadow-xl hover:border-[#55C2B2]/50 hover:bgg-white/3">
                        {/* Profile Image */}
                        <div className="shrink-0 w-16 md:w-20 h-16 md:h-20">
                            <Image
                                src={image}
                                width={80}
                                height={80}
                                alt={name}
                                className="rounded-lg object-cover shadow-md transition-transform duration-500 ease-in-out hover:scale-105"
                            />
                        </div>

                        {/* Info Section */}
                        <div className='-mt-1 md:mt-0'>
                            <div>
                                <motion.h4
                                    whileHover={{ x: 5 }}
                                    className="text-base md:text-lg font-bold text-[#55C2B2] transition-colors duration-500"
                                >
                                    {name}
                                </motion.h4>
                                <p className="text-gray-300 mt-0 md:mt-1 text-xs md:text-sm font-semibold tracking-wide">{title}</p>
                            </div>
                            <div className="flex gap-3 mt-1 md:mt-2">
                                {links?.github && (
                                    <motion.div whileHover={{ scale: 1.2, rotate: -5 }}>
                                        <Link href={links.github}>
                                            <FaGithub className="text-xl text-gray-300 hover:text-[#55C2B2] transition-colors" />
                                        </Link>
                                    </motion.div>
                                )}
                                {links?.linkedin && (
                                    <motion.div whileHover={{ scale: 1.2, rotate: 5 }}>
                                        <Link href={links.linkedin}>
                                            <FaLinkedin className="text-xl text-gray-300 hover:text-[#55C2B2] transition-colors" />
                                        </Link>
                                    </motion.div>
                                )}
                                {links?.twitter && (
                                    <motion.div whileHover={{ scale: 1.2, rotate: -5 }}>
                                        <Link href={links.twitter}>
                                            <FaTwitter className="text-xl text-gray-300 hover:text-[#55C2B2] transition-colors" />
                                        </Link>
                                    </motion.div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TeamMember;