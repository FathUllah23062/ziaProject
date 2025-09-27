import React from "react";
import callUs from '../../assets/call.png';
import pack from '../../assets/pack.png';
import load from '../../assets/load.png';
import delivery from '../../assets/delivery.png';

const steps = [
    {
        title: "1. Call Us for Shifting",
        description: "Plan your move effortlessly with Map Pack Removals LLC.",
        image: callUs,
        link: "tel:+971501436952",
        linkText: "Call Now",
        highlighted: true,
    },
    {
        title: "2. Pack",
        description:
            "Experience meticulous packing services with Map Pack Removals LLC.",
        image: pack,

    },
    {
        title: "3. Load",
        description:
            "Rely on Map Pack Removals LLC for efficient and careful loading and unloading.",
        image: load,

    },
    {
        title: "4. Delivery",
        description: "Bringing your belongings safely to your new location.",
        image: delivery,

    },
];

export default function Process() {
    return (
        <section className="py-16 bg-blue-50" id="process">
            <div className="max-w-7xl mx-auto px-6 text-center">
                {/* Section Heading */}
                <div className="mb-12">
                    <span className="text-sm font-semibold text-blue-600 tracking-wide uppercase">
                        Our Process
                    </span>
                    <h2 className="mt-2 text-3xl md:text-4xl font-bold text-gray-800">
                        4 Easy Steps <span className="text-blue-600">Plan Your Move</span>
                    </h2>
                    <div className="mt-2 w-16 h-1 bg-blue-600 mx-auto rounded-full"></div>
                </div>

                {/* Steps Grid */}
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {steps.map((step, index) => (
                        <div
                            key={index}
                            className={`rounded-xl shadow transition overflow-hidden p-6 flex flex-col items-center text-center ${step.highlighted
                                ? "bg-blue-600 text-white"
                                : "bg-white text-gray-800 hover:shadow-lg"
                                }`}
                        >
                            {/* Icon */}
                            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-blue-100 mb-4">
                                <img
                                    src={step.image}
                                    alt={step.title}
                                    className="w-14 h-14 object-contain"
                                />
                            </div>

                            {/* Title & Description */}
                            <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                            <p
                                className={`text-sm mb-4 ${step.highlighted ? "text-blue-100" : "text-gray-600"
                                    }`}
                            >
                                {step.description}
                            </p>

                            {/* Link */}
                            <a
                                href={step.link}
                                className={`text-sm font-medium flex items-center gap-1 ${step.highlighted
                                    ? "text-white hover:underline"
                                    : "text-blue-600 hover:underline"
                                    }`}
                            >
                                {step.linkText} →
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
