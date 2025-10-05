import React from 'react';
import { cn } from '@/lib/utils';
import { AuroraText } from '../../ui/aurora-text';
import { ShinyButton } from '../../ui/shiny-button';
import { MagicCard } from '../../ui/magic-card';
import { Card } from '../../ui/card';
import { ShimmerButton } from '../../ui/shimmer-button';
import { DotPattern } from '../../ui/dot-pattern';
import { CodeXml, TabletSmartphone, BotMessageSquare, MessagesSquare, Infinity, PanelsTopLeft } from 'lucide-react';
import { hi } from 'date-fns/locale';

const Service = () => {
    const services = [
        {
            title: 'Web Development',
            description:
                'Infinoz develops AI-powered websites using modern technology with SEO-optimized, scalable, responsive solutions.',
            Icon: CodeXml,
        },
        {
            title: 'Apps Development',
            description:
                'Infinoz builds AI-driven mobile apps with Flutter, React Native, ChatGPT, and LangChain for healthcare and retail.',
            Icon: TabletSmartphone,
        },
        {
            title: 'AI Agent Development',
            description:
                'Infinoz builds AI agents with ChatGPT, LangChain, Vapi, and n8n, delivering voice-enabled automated solutions.',
            Icon: BotMessageSquare,
        },
        {
            title: 'AI Chatbot Development',
            description:
                'Infinoz develops AI chatbots with ChatGPT, LangChain, n8n, CRM integration, multilingual support, & engagement.',
            Icon: MessagesSquare,
        },
        {
            title: 'Devops Development',
            description:
                'Infinoz develops AI-powered mobile apps using Flutter, React Native, ChatGPT, and LangChain for healthcare and retail.',
            Icon: Infinity,
        },
        {
            title: 'UI/UX Design',
            description:
                'Infinoz designs AI-driven UI/UX with Figma, TailwindCSS, creating responsive, engaging web and mobile app interfaces.',
            Icon: PanelsTopLeft,
        },
    ];

    return (
    <div id='services' className="relative z-20 flex min-h-[700px] md:min-h-[800px] flex-col items-center justify-center overflow-hidden mt-16 md:mt-20">
            <DotPattern
                width={16}
                height={16}
                x={200}
                y={200}
                // cx={300}
                cy={50}
                // glow={true}
                className={cn(
                    "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
                    "hidden md:block"
                )}
            />
            <div className="flex items-center justify-center">
                <ShinyButton>WHAT WE DONE</ShinyButton>
            </div>
            <h1 className="text-3xl font-bold tracking-tighter md:text-[40px] lg:text-[40px] text-center py-5">
                {/* Web & Software Solutions That Deliver */}
                <AuroraText
                    colors={['#1a69c0', '#00bba9', '#f66c12', '#1a69c0']}
                >Web & Software Solutions That Deliver</AuroraText>
            </h1>
            <p className="text-sm sm:text-[15px] lg:text-lg md:text-lg font-light text-gray-300 text-center max-w-3xl">We craft fast, scalable, and secure digital products tailored to your business goals.</p>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mt-8 sm:mt-10 w-full'>
                {services.map(({ title, description, Icon }) => (
                    <Card key={title} className="p-0 w-full shadow-none border border-gray-700 !bg-transparent">
                        <MagicCard gradientColor="#262626" gradientFrom="#f66c12" gradientTo="#36A4DA">
                            <div className="p-6">
                                <ShimmerButton className="p-2.5 rounded-full mb-5">
                                    <Icon className="w-5 md:w-7 h-5 md:h-7" strokeWidth={1.5} />
                                </ShimmerButton>
                                <h1
                                    className="text-[15px] md:text-lg font-bold mb-2"
                                    itemProp="name"
                                    data-google-rank-keyword="Custom Web Development"
                                >
                                    {title}
                                </h1>
                                <p
                                    className="text-sm md:text-[15px] dark:text-gray-400 leading-relaxed flex-grow"
                                    itemProp="description"
                                    data-google-rank-keyword=""
                                >
                                    {description}
                                </p>
                            </div>
                        </MagicCard>
                    </Card>
                ))}
            </div>

        </div>
    );
};

export default Service;