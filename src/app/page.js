"use client";
import HeroSection from "@/components/HomePage/HeroSection/HeroSection";
import Service from "@/components/HomePage/Service/Service";
import Development from "@/components/HomePage/Development/Development";
import Project from "@/components/HomePage/Project/Project";
import TeamMember from "@/components/HomePage/TeamMember/TeamMember";
import Banner from "@/components/Banner/Banner";
import DevelopmentMobile from "@/components/HomePage/Development/DevelopmentMobile";
import ScrollVelocity from "@/components/Others/ScrollVelocity";

export default function Home() {
  return (
    <div className="font-sans bg-black text-gray-200 min-h-screen relative">
      {/* Main Sections */}
      <main className="container m-auto pt-10 md:pt-32 lg:pt-32 px-5 md:px-24 lg:px-24 xl:px-16 2xl:px-24">
        {/* Hero Section */}
        <HeroSection />
        <Service />
        <div className='hidden md:block'>
          <Development />
        </div>
        <div className='block md:hidden'>
          <DevelopmentMobile />
        </div>
        <Project />
        {/* <Review /> */}
        <TeamMember />
        <div className="my-20 relative z-20 mt-28">
          <ScrollVelocity />
        </div>
        <Banner />
      </main>
    </div>
  );
}
