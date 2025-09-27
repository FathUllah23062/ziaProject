import React from "react";
import localMoving from '../../assets/local_moving.png';
import villaMoving from '../../assets/villa_moving.png';
import officeRelocation from '../../assets/office_relocation.png';
import movingPacking from '../../assets/24_7_moving.png';
import paintingServices from '../../assets/painting_service.png';
import fixingFacilities from '../../assets/fixing.png';

const services = [
    {
        title: "Local Moving",
        description:
            "Relocating to another city or town can be as stressful as moving locally. Our team takes care of packing, transporting, and unpacking.",
        image: localMoving, // replace with your image path
    },
    {
        title: "Villa Moving",
        description:
            "Moving a villa is not just moving it. We handle fragile items and bulky furniture with care, making relocation stress-free.",
        image: villaMoving,
    },
    {
        title: "Office Relocation",
        description:
            "We provide office relocation services with minimal downtime and maximum efficiency for smooth business operations.",
        image: officeRelocation,
    },
    {
        title: "24/7 Moving & Packing",
        description:
            "Sometimes things can change, so we offer moving and packing 24/7. Round-the-clock support with great service.",
        image: movingPacking,
    },
    {
        title: "Painting Services",
        description:
            "We provide professional painting solutions to give your home, office, or villa a fresh new look. From detailed wall finishes to complete repainting, our team ensures top-quality results with clean, efficient, and hassle-free service.",
        image: paintingServices,
    },
    {
        title: "Fixing Facilities",
        description:
            "We provide reliable fixing and setup services to make your new space functional and comfortable. From assembling furniture to installing appliances and fixtures, our team ensures everything is properly fitted and ready to use, so you can settle in without hassle.",
        image: fixingFacilities,
    },

];

export default function Services() {
    return (
        <section className="py-16 bg-gray-50" id="services">
            <div className="max-w-7xl mx-auto px-6 text-center">
                {/* Section Heading */}
                <div className="mb-12">
                    <span className="text-sm font-semibold text-blue-600 tracking-wide uppercase">
                        What We Do
                    </span>
                    <h2 className="mt-2 text-3xl md:text-4xl font-bold text-gray-800">
                        Our <span className="text-blue-600">Services</span>
                    </h2>
                    <div className="mt-2 w-16 h-1 bg-blue-600 mx-auto rounded-full"></div>
                </div>

                {/* Services Grid */}
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl shadow hover:shadow-lg transition p-6 flex flex-col items-center text-center"
                        >
                            <img
                                src={service.image}
                                alt={service.title}
                                className="w-16 h-16 mb-4"
                            />
                            <h3 className="text-lg font-semibold text-gray-800 mb-2">
                                {service.title}
                            </h3>
                            <p className="text-gray-600 text-sm">{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
