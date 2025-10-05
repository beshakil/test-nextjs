"use client";
import React from "react";
import Link from "next/link";
import { AuroraText } from "@/components/ui/aurora-text";
import { NumberTicker } from "@/components/ui/number-ticker";
import { MagicCard } from "@/components/ui/magic-card";
import { BorderBeam } from "@/components/ui/border-beam";
import { Marquee } from "@/components/ui/marquee";
import { ShinyButton } from "@/components/ui/shiny-button";
import TeamMember from "@/components/HomePage/TeamMember/TeamMember";
import { ContactPopup } from "@/components/Popup/ContactPopup";
import { BsWhatsapp } from "react-icons/bs";
import { BreamOne } from "@/components/Others/BreamOne";
import Banner from "@/components/Banner/Banner";
import { ScrollVelocityContainer, ScrollVelocityRow } from "@/components/ui/scroll-based-velocity";
import ScrollVelocity from "@/components/Others/ScrollVelocity";

const StatCard = ({ label, value, suffix = "", delay = 0 }) => (
  <div className="relative rounded-2xl border border-gray-700/80 bg-white/5 backdrop-blur-sm p-6 overflow-hidden">
    <BorderBeam borderWidth={1} colorFrom="#1a69c0" colorTo="#00bba9" duration={7} />
    <div className="text-4xl font-bold text-gray-200">
      <NumberTicker value={value} delay={delay} />{suffix}
    </div>
    <p className="mt-2 text-gray-300 text-sm tracking-wide">{label}</p>
  </div>
);

const ValueCard = ({ title, desc }) => (
  <MagicCard className="rounded-2xl border border-gray-700/80 p-6">
    <h3 className="text-lg font-semibold text-gray-200 mb-2">{title}</h3>
    <p className="text-gray-300 text-sm leading-relaxed">{desc}</p>
  </MagicCard>
);

export default function AboutPageClient() {
  return (
    <main className="relative z-20 container mx-auto px-6 md:px-12 lg:px-24 mt-32">
      <div className="flex flex-col items-center gap-6 max-w-3xl mx-auto text-center mb-20">
        <div className="inline-flex items-center gap-2 rounded-full border border-gray-700 bg-white/5 px-3 py-1 text-sm text-gray-300">
          <span className="h-2 w-2 rounded-full bg-[#55C2B2]" />
          About Infinoz
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-200 drop-shadow-md leading-10 md:leading-18 lg:leading-18">
          We Think. Build. Deliver.
          <br />
          <AuroraText colors={["#1a69c0", "#00bba9", "#f66c12", "#1a69c0"]}>
            Software that moves business forward
          </AuroraText>
        </h1>
        <p className="text-sm sm:text-base md:text-[17px] my-3 text-gray-300 text-center md:text-left lg:text-left">
          We are a product-focused software company crafting seamless digital experiences across web, mobile, and AI. Our team blends strategy, design, and engineering to launch and scale products users love.
        </p>
        <div className="flex flex-wrap gap-4">
          <ContactPopup />
          <Link href="https://wa.me/1XXXXXXXXXX" className="inline-flex">
            <button className="flex items-center gap-2 h-10 md:h-12 relative border border-gray-700 hover:border-gray-600 backdrop-blur-lg hover:backdrop-blur-lg overflow-hidden cursor-pointer bg-transparent text-gray-200 hover:text-gray-200 rounded-md text-sm md:text-base font-normal px-5 sm:px-8 md:px-8 lg:px-8 hover:translate-y-[-2px] transition-all duration-300" variant="outline">
              <BsWhatsapp className="size-4" /> Whatsapp Us
              <BorderBeam
                size={60}
                className="from-transparent via-[#00bba9] to-transparent"
              />
            </button>
          </Link>
        </div>
      </div>

      <div className="my-20">
        <div className="mb-16">
          <div className="flex items-center justify-center">
            <ShinyButton>Our Technology Stack</ShinyButton>
          </div>
          <h1 className="text-3xl font-bold tracking-tighter md:text-[40px] lg:text-[40px] text-center py-5">
            Built With{" "}
            <AuroraText
              colors={['#1a69c0', '#00bba9', '#f66c12', '#1a69c0']}
            >Cutting-Edge Tools</AuroraText>
          </h1>
          <p className="text-sm sm:text-base lg:text-lg md:text-lg font-light text-gray-300 text-center">We craft fast, scalable, and secure digital products tailored to your business goals.</p>
        </div>
        <BreamOne />
      </div>
      <div className="-mt-12 md:mt-0">
        <TeamMember />
      </div>
      <div className="my-20">
        <ScrollVelocity />
      </div>
      <Banner />
    </main>
  );
}
