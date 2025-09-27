import React from "react";
import whatsappIcon from "../../assets/whatsappIcon.svg";
import phoneIcon from "../../assets/phone.svg";

export default function FloatingButtons() {
    return (
        <div className="fixed bottom-4 right-4 flex flex-col gap-3 z-50">
            {/* WhatsApp Button */}
            <a
                href="https://wa.me/+971501436952" // <-- replace with your WhatsApp number
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full shadow-lg bg-white flex items-center justify-center hover:scale-110 transition-transform"
            >
                <img src={whatsappIcon} alt="WhatsApp" className="w-8 h-8" />
            </a>

            {/* Phone Button */}
            <a
                href="tel:+971501436952"
                className="w-12 h-12 rounded-full shadow-lg bg-white flex items-center justify-center hover:scale-110 transition-transform"
            >
                <img src={phoneIcon} alt="Phone" className="w-8 h-8" />
            </a>
        </div>
    );
}
