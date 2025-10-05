import React from 'react';
import { ArrowRight, Check } from "lucide-react";
import { BorderBeam } from '../ui/border-beam';
import { NumberTicker } from '../ui/number-ticker';
import './banner.css';
import { ContactPopup } from '../Popup/ContactPopup';

const stats = [
    { number: "1", label: "Years of experience" },
    { number: "6", label: "Team advisor" },
    { number: "8", label: "Successful projects" },
    { number: "8", label: "Client feedbacks" },
];

const Banner = () => {
    return (
        <div className="relative z-20 bg-gray-900/90 border border-gray-700 p-5 md:p-12 overflow-hidden rounded-lg mt-24 md:mt-32">
            <BorderBeam className="from-transparent via-[#F66C12] to-transparent" duration={20} size={150} />
            {/* Background gradients */}
            <div className="absolute -top-32 -right-32 h-64 w-64 bg-gradient-to-br from-[#1a69c0]/50 to-[#f66c12]/20 blur-3xl"></div>
            <div className="absolute top-0 left-0 h-full w-full bg-gradient-to-b from-[#00bba9] to-[#f66c12] opacity-10"></div>

            {/* Content */}
            <div className="relative flex flex-col md:flex-row items-center md:items-start justify-between">
                {/* Text */}
                <div className="md:max-w-xl">
                    <h2 className="text-2xl md:text-3xl text-center md:text-left font-bold text-gray-200">
                        Ready to transform your business?
                    </h2>
                    <p className="text-gray-300 mt-5 md:mt-2 mb-7 md:mb-0 text-center md:text-left text-sm md:text-base">
                        Join thousands of companies already using our platform.
                    </p>
                </div>
                <ContactPopup />
            </div>
            <div className="flex justify-between mt-6 md:mt-12 flex-wrap gap-5">
                {stats.map((item, index) => (
                    <div
                        key={index}
                        className="flex gap-2 items-center"
                    >
                        <NumberTicker
                            value={item.number}
                            className="text-[40px] md:text-5xl font-bold tracking-tighter whitespace-pre-wrap text-black dark:text-gray-200"
                        />
                        <p className="text-sm md:text-base sm:text-base text-left w-20 ml-1">
                            {item.label}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Banner;