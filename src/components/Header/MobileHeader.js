"use client"
import { Button } from "@/components/ui/button"
import { LuMenu } from "react-icons/lu";
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "../ui/drawer"
import { ContactPopup } from "../Popup/ContactPopup";
import Link from "next/link";
import { usePathname } from 'next/navigation';
import { IoClose } from "react-icons/io5";
import infiNozLogo from '../../assets/logo/infinozLogo.png';
import Image from "next/image";

export default function MobileHeader() {

    const pathname = usePathname();

    const baseLink = "text-gray-300 hover:text-gray-200 transition-colors";
    const activeLink = "!text-[#f66c12] font-semibold";
    const underlineBase = "relative after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:transition-transform after:duration-300";
    const underlineActive = "after:scale-x-100 after:bg-[#36A4DA]";
    const underlineInactive = "after:bg-transparent";
    const normalize = (p) => (p !== '/' && p.endsWith('/') ? p.slice(0, -1) : p);

    const isActive = (href) => {
        const p = normalize(pathname || '/');
        const h = normalize(href);
        return p === h || p.startsWith(h + '/');
    };


    return (
        <div className="flex flex-wrap gap-4">
            {/* Right drawer */}
            <Drawer direction="left">
                <DrawerTrigger asChild>
                    <button className="rounded-md p-1.5 border border-gray-700"><LuMenu className="text-2xl" /></button>
                </DrawerTrigger>
                <DrawerContent>
                    <div className="h-full w-full">
                        <DrawerHeader className="hidden">
                            <DrawerTitle>Right Drawer</DrawerTitle>
                            <DrawerDescription>This drawer slides in from the right.</DrawerDescription>
                        </DrawerHeader>
                        <div className="p-5">
                            <div className="flex justify-between items-center mb-10">
                                <Link href="/" className="flex items-center space-x-2">
                                    <Image src={infiNozLogo} alt="Infinoz Logo" width={100} className="object-cover w-auto h-8 ml-1 md:ml-0" />
                                </Link>
                                <DrawerClose asChild>
                                    <IoClose className="text-3xl text-gray-300 float-right cursor-pointer" />
                                </DrawerClose>
                            </div>
                            <div className="flex flex-col justify-center items-center space-y-6">
                                <Link onClick={() => setIsOpen(false)} href="/" className={`${baseLink} block pt-4 ${isActive('/') ? activeLink : ''}`}>Home</Link>
                                <Link onClick={() => setIsOpen(false)} href="/services" className={`${baseLink} block ${isActive('/services') ? activeLink : ''}`}>Services</Link>
                                <Link onClick={() => setIsOpen(false)} href="/projects" className={`${baseLink} block ${isActive('/projects') ? activeLink : ''}`}>Projects</Link>
                                <Link onClick={() => setIsOpen(false)} href="/about" className={`${baseLink} block ${isActive('/about') ? activeLink : ''}`}>About Us</Link>
                                <Link onClick={() => setIsOpen(false)} href="/contact" className={`${baseLink} block ${isActive('/contact') ? activeLink : ''}`}>Contact</Link>
                            </div>
                            <div className="flex flex-col gap-2 p-4 mt-10">
                                <ContactPopup />
                            </div>
                        </div>
                        <DrawerFooter>
                            <div className="absolute bottom-10 left-0 w-full px-5">
                                <div className="flex items-center justify-center md:justify-start space-x-4">
                                    <Link href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300">
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                                    </Link>
                                    <Link href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-sky-500 hover:shadow-lg hover:shadow-sky-500/30 transition-all duration-300">
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" /></svg>
                                    </Link>
                                    <Link href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-purple-500 hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300">
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" /></svg>
                                    </Link>
                                </div>
                                <div className="flex flex-wrap justify-center items-center gap-2 mt-5">
                                    <Link href="/privacy-policy" className="text-gray-400 hover:text-gray-200 transition text-sm">Privacy Policy</Link>
                                    <Link href="/terms-of-service" className="text-gray-400 hover:text-gray-200 transition text-sm ml-3">Terms of Service</Link>
                                    <Link href="/cookies" className="text-gray-400 hover:text-gray-200 transition text-sm">Cookies</Link>
                                </div>
                            </div>
                        </DrawerFooter>
                    </div>
                </DrawerContent>
            </Drawer>
        </div>
    )
}