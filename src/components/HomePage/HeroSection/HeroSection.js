import React from 'react';
import './hero.css'
import { SparklesText } from '../../ui/sparkles-text';
// import { TypingAnimationLooper } from '../../ui/typing-animation-looper';
import { ShimmerButton } from '../../ui/shimmer-button';
import { BorderBeam } from '../../ui/border-beam';
import { Button } from '../../ui/button';
import HeroRightSide from './HeroRightSide';
import HeroTest from './HeroTest';
import { IconCloudCom } from '../../Others/IconCloudCom';
import { ContactPopup } from '../../Popup/ContactPopup';
import { TypingAnimation } from '@/components/ui/typing-animation';

const HeroSection = () => {
    return (
        <div className='relative z-20 flex flex-col-reverse md:flex-row items-center md:items-start justify-between mt-16 gap-8 md:gap-6'>
            <div className='w-full md:w-[55%]'>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-200 drop-shadow-md leading-10 md:leading-18 lg:leading-18 text-center md:text-left lg:text-left -mt-10 md:-mt-0">
                    AI Integrated Tech <br />
                    Solutions That <br />
                    <TypingAnimation className="gradient-text text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold gradient-text-animation" words={["Propel Business", "Expedite Deals", "Draws Eyes"]} loop />
                </h1>
                <div>
                    <p className="text-sm sm:text-base md:text-[17px] my-10 text-gray-300 text-center md:text-left lg:text-left">
                        Infinoz is a forward-thinking software company specializing in AI solutions, custom app development, and end-to-end software services. We help businesses tackle complex tech challenges with smart, scalable, and efficient digital solutions.
                    </p>
                </div>
                <div className='flex gap-4 sm:gap-5 relative z-20 flex-wrap justify-center md:justify-start'>
                    <ContactPopup />
                    <button className="h-10 md:h-12 relative border border-gray-700 hover:border-gray-600 backdrop-blur-lg hover:backdrop-blur-lg overflow-hidden cursor-pointer bg-transparent text-gray-200 hover:text-gray-200 rounded-md text-sm md:text-base font-normal px-5 sm:px-8 md:px-8 lg:px-8 hover:translate-y-[-2px] transition-all duration-300" variant="outline">
                        Our Portfolio
                        <BorderBeam
                            size={60}
                            className="from-transparent via-[#36A4DA] to-transparent"
                        />
                    </button>
                </div>

            </div>
            <div className='w-full md:w-[45%] flex md:block justify-center'>
                <IconCloudCom />
            </div>
        </div >
    );
};

export default HeroSection;