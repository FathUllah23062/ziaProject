import React, { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import logo from "../../assets/logo.png"

export function NavigationBar() {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: "Home", href: "#home" },
        { name: "Services", href: "#services" },
        { name: "Our Team", href: "#team" },
        { name: "Contact Us", href: "#contact" },
        { name: "Our Process", href: "#process" },
    ];

    return (
        <nav className="bg-white shadow-md fixed w-full z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">

                    {/* Left: Logo */}

                    <div className="flex-shrink-0">
                        <img
                            src={logo}
                            alt="Company Logo"
                            className="h-16 w-16 object-cover rounded-full border-2 border-red-300"
                        />
                    </div>
                    {/* Center: Navigation */}
                    <div className="hidden md:flex space-x-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>

                    {/* phone number */}

                    <a
                        href="tel:+971501436952"
                        className="hidden md:flex items-center gap-2 text-gray-700 font-medium"
                    >
                        <Phone className="w-5 h-5 text-blue-600" />
                        <span>+971501436952</span>
                    </a>
                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-700 hover:text-blue-600"
                        >
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Dropdown */}
            {isOpen && (
                <div className="md:hidden bg-white shadow-md px-4 py-3 space-y-2 flex flex-col items-center ">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="block text-gray-700 hover:text-blue-600 font-medium"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.name}
                        </a>
                    ))}
                </div>
            )}
        </nav>
    );
}
