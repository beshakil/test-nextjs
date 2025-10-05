import { BsWhatsapp } from "react-icons/bs";
import { ContactPopup } from "@/components/Popup/ContactPopup";
import ContactFrom from "@/components/Popup/ContactFrom";
import Link from "next/link";
import { BorderBeam } from "@/components/ui/border-beam";
import { AuroraText } from "@/components/ui/aurora-text";

export default function ContactPageClient() {

  return (
    <section className="relative z-20 container mx-auto px-6 md:px-12 lg:px-24 mt-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-32 items-center">
        <div>
          <div className="flex justify-center md:justify-start my-2">
            <p className="inline-block text-[10px] tracking-widest px-3 py-1 rounded-full border border-gray-700/80 bg-black/30 text-gray-300">Contact • START A PROJECT</p>
          </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-center md:text-left font-extrabold text-gray-200 drop-shadow-md leading-10 md:leading-18 lg:leading-18">
            Let’s craft your next product — <AuroraText colors={['#1a69c0', '#00bba9', '#f66c12', '#1a69c0']}>fast, scalable, and AI-ready</AuroraText>
          </h1>
          <p className="text-sm sm:text-base md:text-[17px] my-8 md:my-10 text-gray-300 text-center md:text-left lg:text-left">
            Tell us about your idea, timeline, and goals. We’ll align on scope and kick off with a free strategy call.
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
        <div className="relative border border-gray-700 backdrop-blur-sm bg-gray-50/[.10] p-4 md:p-8 rounded-2xl">
          <BorderBeam
            duration={20} size={150}
            className="from-transparent via-[#f66c12] to-transparent"
          />
          <ContactFrom />
        </div>
      </div>
    </section>
  );
}
