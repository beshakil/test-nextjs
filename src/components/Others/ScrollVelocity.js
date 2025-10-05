import React from 'react';
import { ScrollVelocityContainer, ScrollVelocityRow } from '../ui/scroll-based-velocity';

const ScrollVelocity = () => {
    return (
        <div className="relative z-20 flex w-full flex-col items-center justify-center overflow-hidden">
            <ScrollVelocityContainer className="text-2xl font-bold tracking-[-0.02em] md:text-4xl md:leading-[5rem]">
                <ScrollVelocityRow baseVelocity={2} direction={1}>
                    <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-white ml-5" /> Web Apps <span className="h-2.5 w-2.5 rounded-full bg-white ml-5" /> Mobile Apps <span className="h-2.5 w-2.5 rounded-full bg-white ml-5" /> AI Solutions <span className="h-2.5 w-2.5 rounded-full bg-white ml-5" /> DevOps <span className="h-2.5 w-2.5 rounded-full bg-white ml-5" /> UI/UX Design <span className="h-2.5 w-2.5 rounded-full bg-white ml-5" /> SaaS Platforms <span className="h-2.5 w-2.5 rounded-full bg-white ml-5" /> Cloud Solutions
                    </div>
                </ScrollVelocityRow>
                <ScrollVelocityRow baseVelocity={2} direction={-1} className="mt-0 md:-mt-10">
                    <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-white ml-5" /> Web Apps <span className="h-2.5 w-2.5 rounded-full bg-white ml-5" /> Mobile Apps <span className="h-2.5 w-2.5 rounded-full bg-white ml-5" /> AI Solutions <span className="h-2.5 w-2.5 rounded-full bg-white ml-5" /> DevOps <span className="h-2.5 w-2.5 rounded-full bg-white ml-5" /> UI/UX Design <span className="h-2.5 w-2.5 rounded-full bg-white ml-5" /> SaaS Platforms <span className="h-2.5 w-2.5 rounded-full bg-white ml-5" /> Cloud Solutions
                    </div>
                </ScrollVelocityRow>
            </ScrollVelocityContainer>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-[#000000]"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-[#000000]"></div>
        </div>
    );
};

export default ScrollVelocity;