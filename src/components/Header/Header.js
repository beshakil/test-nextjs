"use client";
import Image from 'next/image';
import React, { useState } from 'react';
import infiNozLogo from '../../assets/logo/infinozLogo.png';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { TbBrandBooking } from "react-icons/tb";
import { BorderBeam } from '../ui/border-beam';
import { ClipboardClock } from 'lucide-react';
import MobileHeader from './MobileHeader';

const Header = () => {
    const pathname = usePathname();

    const baseLink = "text-gray-300 hover:text-gray-200 transition-colors";
    const activeLink = "text-[#36A4DA] font-semibold";
    const underlineBase = "relative after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:transition-transform after:duration-300";
    const underlineActive = "after:scale-x-100 after:bg-[#36A4DA]";
    const underlineInactive = "after:bg-transparent";
    const normalize = (p) => (p !== '/' && p.endsWith('/') ? p.slice(0, -1) : p);
    const isActive = (href) => {
        const p = normalize(pathname || '/');
        const h = normalize(href);
        return p === h || p.startsWith(h + '/');
    };

    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="h-[72px] fixed top-0 left-0 w-full z-50 transition-colors duration-300 backdrop-blur-lg border-b border-gray-900">
            <nav className="mx-auto px-4 sm:px-6 md:px-10 py-4 flex justify-between items-center">
                <Link href="/" className="flex items-center space-x-2">
                    <Image src={infiNozLogo} alt="Infinoz Logo" width={140} className="object-cover w-auto h-9 md:h-10 ml-1 md:ml-0" />
                </Link>
                <div className="hidden md:flex items-center space-x-6 text-[15px]">
                    <Link href="/" className={`${baseLink} ${underlineBase} ${isActive('/') ? `${activeLink} ${underlineActive}` : underlineInactive}`}>Home</Link>
                    <Link href="/services" className={`${baseLink} ${underlineBase} ${isActive('/services') ? `${activeLink} ${underlineActive}` : underlineInactive}`}>Services</Link>
                    <Link href="/projects" className={`${baseLink} ${underlineBase} ${isActive('/projects') ? `${activeLink} ${underlineActive}` : underlineInactive}`}>Projects</Link>
                    <Link href="/about" className={`${baseLink} ${underlineBase} ${isActive('/about') ? `${activeLink} ${underlineActive}` : underlineInactive}`}>About Us</Link>
                    <Link href="/contact" className={`${baseLink} ${underlineBase} ${isActive('/contact') ? `${activeLink} ${underlineActive}` : underlineInactive}`}>Contact</Link>
                </div>
                <div>
                    {/* <Link href="contacts" className="px-5 py-2 rounded-full header-btn">Book a call</Link> */}
                    <Link href="/contact" className="hidden sm:inline-flex">
                        <button className="flex items-center text-sm gap-2 relative border backdrop-blur-sm bg-gray-50/[.10] hover:bg-gray-50/[.15] border-gray-700 hover:border-gray-600 cursor-pointer text-gray-200 hover:text-gray-200 rounded-md font-normal px-5 pt-[6px] pb-2 hover:translate-y-[-2px] transition-all duration-300" variant="outline">
                            <ClipboardClock size={16} /> Book a call
                            <BorderBeam
                                size={60}
                                className="from-transparent via-[#00bba9] to-transparent"
                            />
                        </button>
                    </Link>
                </div>
                <div className="md:hidden">
                    <MobileHeader />
                </div>
            </nav>
        </header>
    );
};

export default Header;