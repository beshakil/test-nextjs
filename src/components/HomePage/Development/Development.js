import React from 'react';
import { AuroraText } from '../../ui/aurora-text';
import { BorderBeam } from '../../ui/border-beam';
import { RainbowButton } from '../../ui/rainbow-button';
import { ShinyButton } from '../../ui/shiny-button';

const Development = () => {
    return (
        <section id="dev-journey" className="relative z-20 flex-col justify-center text-center mt-20">
            <div className="flex items-center justify-center">
                <ShinyButton>WHY CHOOSE US ?</ShinyButton>
            </div>
            <h1 className="text-3xl font-bold tracking-tighter md:text-[40px] lg:text-[40px] text-center py-5 mb-0 md:mb-20">
                <AuroraText
                    colors={['#1a69c0', '#00bba9', '#f66c12', '#1a69c0']}
                >The Development Journey</AuroraText>
            </h1>
            <div className="" style={{ position: "relative", minHeight: 600 }}>
                <svg id="journey-svg" className="dev-journey-svg" viewBox="0 0 1000 600" xmlns="http://www.w3.org/2000/svg">
                    <path id="path-main" d="M 500 302.5 C 480 247.5, 520 137.5, 500 55" className="journey-path" />

                    <path id="path-branch1" d="M 490 280 C 350 240, 200 200, 150 120" className="journey-path" />

                    <path id="path-branch2" d="M 510 280 C 650 240, 800 200, 850 120" className="journey-path" />

                    <circle cx="0" cy="0" r="8" className="journey-dot-first">
                        <animateMotion dur="6s" repeatCount="indefinite" begin="0s" calcMode="spline" keySplines="0.42 0 0.58 1">
                            <mpath xlinkHref="#path-main" />
                        </animateMotion>
                    </circle>
                    <circle cx="0" cy="0" r="8" className="journey-dot-second">
                        <animateMotion dur="6s" repeatCount="indefinite" begin="2s" calcMode="spline" keySplines="0.42 0 0.58 1">
                            <mpath xlinkHref="#path-branch1" />
                        </animateMotion>
                    </circle>
                    <circle cx="0" cy="0" r="8" className="journey-dot-third">
                        <animateMotion dur="6s" repeatCount="indefinite" begin="4s" calcMode="spline" keySplines="0.42 0 0.58 1">
                            <mpath xlinkHref="#path-branch2" />
                        </animateMotion>
                    </circle>
                </svg>
                <div className="w-68 text-left rounded-lg backdrop-blur-sm bg-gray-50/[.10] hover:bg-gray-50/[.15] border border-gray-700 hover:border-gray-600 p-5" style={{ position: "absolute", top: "calc(100px - 1rem)", left: "50%", top: "100px", transform: "translateX(-50%) translateY(-100%)" }}>
                    <h3 className="text-lg font-bold mb-2">Strategy</h3>
                    <p className="text-sm text-gray-400">We begin by understanding your vision to craft a tailored strategy that aligns with your business goals.</p>
                    <BorderBeam className="from-transparent via-[#F66C12] to-transparent" duration={8} size={100} />
                </div>

                <div className="w-68 text-left rounded-lg backdrop-blur-sm bg-gray-50/[.10] hover:bg-gray-50/[.15] border border-gray-700 hover:border-gray-600 p-5" style={{ position: "absolute", top: "calc(150px - 1rem)", left: "240px", top: "150px", transform: "translateX(-50%) translateY(-100%)" }}>
                    <h3 className="text-lg font-bold mb-2">Design</h3>
                    <p className="text-sm text-gray-400">Our team creates intuitive and engaging UI/UX designs, ensuring a seamless user experience for your audience.</p>
                    <BorderBeam className="from-transparent via-[#36A4DA] to-transparent" duration={8} size={100} />
                </div>

                <div className="w-68 text-left rounded-lg backdrop-blur-sm bg-gray-50/[.10] hover:bg-gray-50/[.15] border border-gray-700 hover:border-gray-600 p-5" style={{ position: "absolute", top: "calc(150px - 1rem)", right: "-30px", top: "150px", transform: "translateX(-50%) translateY(-100%)" }}>
                    <h3 className="text-lg font-bold mb-2">Execution</h3>
                    <p className="text-sm text-gray-400">We build robust and scalable solutions using cutting-edge technologies, ensuring your project is delivered on time.</p>
                    <BorderBeam className="from-transparent via-[#1a69c0] to-transparent" duration={8} size={100} />
                </div>

                <div className="w-68 text-left rounded-lg backdrop-blur-sm bg-gray-50/[.10] hover:bg-gray-50/[.15] border border-gray-700 hover:border-gray-600 p-5" style={{ position: "absolute", top: "430px", left: "50%", transform: "translateX(-50%) translateY(-100%)" }}>
                    <h3 className="text-lg font-bold mb-2">Support</h3>
                    <p className="text-sm text-gray-400">Our partnership does not end at launch. We provide ongoing support and maintenance to ensure your solution remains secure.</p>
                    <BorderBeam className="from-transparent via-[#ffff] to-transparent" duration={8} size={100} />
                </div>
            </div>
        </section>
    );
};

export default Development;