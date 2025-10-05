import React from 'react';
import './footer.css'
import Image from 'next/image';
import infiNozLogo from '../../assets/logo/infinozLogo.png';
import { MdOutlineEmail } from "react-icons/md";
import { LuPhone } from "react-icons/lu";
import { MdOutlineLocationOn } from "react-icons/md";
import Link from 'next/link';


const Footer = () => {
    return (
        <footer className="relative z-20 bg-white/3 border-t border-t-gray-800 backdrop-blur-lg text-gray-200 mt-24 sm:mt-32 px-0 sm:px-6 md:px-10">
            <div className="absolute top-0 left-0 w-full h-full opacity-20 z-[5] pointer-events-none hidden md:block" aria-hidden="true">
                <div className="absolute top-20 left-10 w-32 h-32 bg-blue-500 rounded-full filter blur-3xl animate-float1"></div>
                <div className="absolute top-40 right-20 w-40 h-40 bg-purple-500 rounded-full filter blur-3xl animate-float2"></div>
                <div className="absolute bottom-10 left-1/2 w-48 h-48 bg-cyan-500 rounded-full filter blur-3xl animate-float3"></div>
            </div>
            <div className="relative p-6 sm:p-10 md:p-16 pb-8 md:pb-10 z-10">
                <div className="block md:flex justify-between gap-6 sm:gap-8 md:gap-10">
                    <div className="group w-full md:w-[25%]">
                        <div className="flex items-center justify-center md:justify-start space-x-2 mb-6">
                            <Link href="/" className="flex items-center space-x-2">
                                <Image src={infiNozLogo} alt="Infinoz Logo" width={150} className="object-cover" />
                            </Link>
                        </div>

                        <p className="text-gray-300 mb-6 text-[15px] mx-5 md:mx-0 md:text-base text-center md:text-left">Infinoz is a software company focused on AI, custom apps, and complete software solutions.</p>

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
                    </div>
                    <div className='flex justify-between w-full md:w-[50%] my-10 md:my-0'>
                        <div className='sm:ml-5 w-[50%]'>
                            <h3 className="text-lg font-semibold mb-6 relative inline-block">
                                <span className="relative z-10">Quick Links</span>
                                <span className="absolute bottom-0 left-0 w-full h-1 bg-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></span>
                            </h3>
                            <ul className="space-y-3">
                                <li><Link href="#" className="text-gray-300 hover:text-gray-200 hover:pl-2 transition-all duration-300 flex items-center text-sm md:text-base">
                                    Home</Link></li>
                                <li><Link href="#" className="text-gray-300 hover:text-gray-200 hover:pl-2 transition-all duration-300 flex items-center text-sm md:text-base">
                                    Projects</Link></li>
                                <li><Link href="#" className="text-gray-300 hover:text-gray-200 hover:pl-2 transition-all duration-300 flex items-center text-sm md:text-base">
                                    Services</Link></li>
                                <li><Link href="#" className="text-gray-300 hover:text-gray-200 hover:pl-2 transition-all duration-300 flex items-center text-sm md:text-base">
                                    Blogs</Link></li>
                                <li><Link href="#" className="text-gray-300 hover:text-gray-200 hover:pl-2 transition-all duration-300 flex items-center text-sm md:text-base">
                                    About us</Link></li>
                            </ul>
                        </div>
                        <div className='sm:ml-5 w-[50%]'>
                            <h3 className="text-lg font-semibold mb-6 relative inline-block">
                                <span className="relative z-10">Services</span>
                                <span className="absolute bottom-0 left-0 w-full h-1 bg-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></span>
                            </h3>
                            <ul className="space-y-3">
                                <li><Link href="#" className="text-gray-300 hover:text-gray-200 hover:pl-2 transition-all duration-300 flex items-center text-sm md:text-base">
                                    Web development</Link></li>
                                <li><Link href="#" className="text-gray-300 hover:text-gray-200 hover:pl-2 transition-all duration-300 flex items-center text-sm md:text-base">
                                    App development</Link></li>
                                <li><Link href="#" className="text-gray-300 hover:text-gray-200 hover:pl-2 transition-all duration-300 flex items-center text-sm md:text-base">
                                    AI development</Link></li>
                                <li><Link href="#" className="text-gray-300 hover:text-gray-200 hover:pl-2 transition-all duration-300 flex items-center text-sm md:text-base">
                                    Devops development</Link></li>
                                <li><Link href="#" className="text-gray-300 hover:text-gray-200 hover:pl-2 transition-all duration-300 flex items-center text-sm md:text-base">
                                    UI/UX design</Link></li>
                            </ul>
                        </div>
                    </div>

                    <div className='w-full md:w-[25%]'>
                        <h3 className="text-lg font-semibold mb-6">Get in Touch</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start">
                                <div className="flex-shrink-0 mt-1">
                                    <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center animate-pulse">
                                        <MdOutlineEmail />
                                    </div>
                                </div>
                                <div className="ml-3">
                                    <p className="text-sm text-gray-300 font-bold">Email</p>
                                    <Link href="mailto:manueljosedala@hotmail.com" className="text-sm md:text-base text-gray-200 hover:text-blue-400 transition">hello@infinoz.com</Link>
                                </div>
                            </li>
                            <li className="flex items-start">
                                <div className="flex-shrink-0 mt-1">
                                    <div
                                        className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center animate-pulse"
                                        style={{ animationDelay: "0.2s" }}
                                    >
                                        <LuPhone />
                                    </div>
                                </div>
                                <div className="ml-3">
                                    <p className="text-sm text-gray-300 font-bold">Phone</p>
                                    <Link href="tel:+880185-4427358" className="text-sm md:text-base text-gray-200 hover:text-blue-400 transition">+880185-4427358</Link>
                                </div>
                            </li>
                            <li className="flex items-start">
                                <div className="flex-shrink-0 mt-1">
                                    <div
                                        className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center animate-pulse"
                                        style={{ animationDelay: "0.2s" }}
                                    >
                                        <MdOutlineLocationOn />
                                    </div>
                                </div>
                                <div className="ml-3">
                                    <p className="text-sm text-gray-300 font-bold">Address</p>
                                    <Link href="/" className="text-sm md:text-base text-gray-200 hover:text-blue-400 transition">266/3/D, Ishakha Road, Ansarcamp, Mirpur 1 Dhaka, Bangladesh.</Link>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-10 sm:mt-14 md:mt-16 pt-6 sm:pt-8 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-400 text-sm mb-4 md:mb-0">
                        &copy; <span id="year" className="text-blue-400"></span> Infinoz. All rights reserved.
                    </p>
                    <div className="flex space-x-6">
                        <Link href="/privacy-policy" className="text-gray-400 hover:text-gray-200 transition text-sm">Privacy Policy</Link>
                        <Link href="/terms-of-service" className="text-gray-400 hover:text-gray-200 transition text-sm">Terms of Service</Link>
                        <Link href="/cookies" className="text-gray-400 hover:text-gray-200 transition text-sm">Cookies</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;