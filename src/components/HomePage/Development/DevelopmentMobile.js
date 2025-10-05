import { AuroraText } from '@/components/ui/aurora-text';
import { BorderBeam } from '@/components/ui/border-beam';
import { ShineBorder } from '@/components/ui/shine-border';
import { ShinyButton } from '@/components/ui/shiny-button';
import React from 'react';

const DevelopmentMobile = () => {
    return (
        <div className="relative z-20 flex-col justify-center text-center mt-20">
            <div className="flex items-center justify-center">
                <ShinyButton>WHY CHOOSE US ?</ShinyButton>
            </div>
            <h1 className="text-3xl font-bold tracking-tighter md:text-[40px] lg:text-[40px] text-center py-5 mb-0 md:mb-20">
                <AuroraText
                    colors={['#1a69c0', '#00bba9', '#f66c12', '#1a69c0']}
                >The Development Journey</AuroraText>
            </h1>
            <div className='flex flex-col gap-4 '>
                <div className="text-left rounded-lg backdrop-blur-sm bg-gray-50/[.10] hover:bg-gray-50/[.15] border border-gray-700 hover:border-gray-600 p-5">
                    <h3 className="text-lg font-bold mb-2">1. Strategy</h3>
                    <p className="text-sm text-gray-400">We begin by understanding your vision to craft a tailored strategy that aligns with your business goals.</p>
                    <ShineBorder shineColor={["#00bba9", "#1a69c0"]} />
                </div>

                <div className="text-left rounded-lg backdrop-blur-sm bg-gray-50/[.10] hover:bg-gray-50/[.15] border border-gray-700 hover:border-gray-600 p-5">
                    <h3 className="text-lg font-bold mb-2">2. Design</h3>
                    <p className="text-sm text-gray-400">Our team creates intuitive and engaging UI/UX designs, ensuring a seamless user experience for your audience.</p>
                    <ShineBorder shineColor={["#f66c12", "#00bba9"]} />
                </div>

                <div className="text-left rounded-lg backdrop-blur-sm bg-gray-50/[.10] hover:bg-gray-50/[.15] border border-gray-700 hover:border-gray-600 p-5">
                    <h3 className="text-lg font-bold mb-2">3. Execution</h3>
                    <p className="text-sm text-gray-400">We build robust and scalable solutions using cutting-edge technologies, ensuring your project is delivered on time.</p>
                    <ShineBorder shineColor={["#00bba9", "#1a69c0"]} />
                </div>

                <div className="text-left rounded-lg backdrop-blur-sm bg-gray-50/[.10] hover:bg-gray-50/[.15] border border-gray-700 hover:border-gray-600 p-5">
                    <h3 className="text-lg font-bold mb-2">4. Support</h3>
                    <p className="text-sm text-gray-400">Our partnership does not end at launch. We provide ongoing support and maintenance to ensure your solution remains secure.</p>
                    <ShineBorder shineColor={["#f66c12", "#00bba9"]} />
                </div>
            </div>
        </div>
    );
};

export default DevelopmentMobile;