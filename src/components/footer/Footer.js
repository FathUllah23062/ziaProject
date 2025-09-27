import React from "react";
import { Phone, Mail, MapPin } from "lucide-react"; // you can use your own icons/images

export default function Footer() {
    return (
        <footer className="bg-white shadow-md ">
            <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">

                {/* Company Info */}
                <div>
                    <h2 className="text-2xl font-bold mb-4">Rafiq Packers & Movers</h2>
                    <p className="text-sm leading-relaxed">
                        Trusted moving and packing services. We provide stress-free
                        relocation for homes, offices, and villas with expert care
                        and affordable pricing.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#home" className="hover:text-gray-200">Home</a></li>
                        <li><a href="#services" className="hover:text-gray-200">Services</a></li>
                        <li><a href="#team" className="hover:text-gray-200">Our Team</a></li>
                        <li><a href="#process" className="hover:text-gray-200">Our Process</a></li>
                        <li><a href="#contact" className="hover:text-gray-200">Contact Us</a></li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div>
                    <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
                    <ul className="space-y-3 text-sm">
                        <li className="flex items-center gap-2">
                            <Phone className="w-4 h-4" />
                            <a href="tel:+971501436952" className="hover:text-gray-200">
                                +971 50 143 6952
                            </a>
                        </li>
                        <li className="flex items-center gap-2">
                            <Mail className="w-4 h-4" />
                            <a
                                href="https://mail.google.com/mail/?view=cm&fs=1&to=Ziakhan.on@gmail.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-gray-200"
                            >
                                Ziakhan.on@gmail.com
                            </a>
                        </li>
                        <li className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            <span>Al Mankhool - Dubai - United Arab Emirates</span>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="bg-white shadow-md  text-center py-4 text-sm">
                © {new Date().getFullYear()} Rafiq Packers & Movers. All rights reserved.
            </div>
        </footer>
    );
}
