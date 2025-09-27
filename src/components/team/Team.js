import React from "react";
import ceo from '../../assets/ceo.jpg';
import carpenter from '../../assets/carpenter.jpg';
import driver from '../../assets/driver.jpg';
import movingSpecialist from '../../assets/movingSpecialist.jpg';
const teamMembers = [
    {
        name: "Zia Ullah",
        role: "CEO & Founder",
        image: ceo
    },
    {
        name: "Riaz",
        role: "Carpenter",
        image: carpenter
    },
    {
        name: "Tariq",
        role: "Driver",
        image: driver
    },
    {
        name: "Tabullah",
        role: "Moving Specialist", // 👈 related to moving/packing
        image: movingSpecialist
    },
];

export default function Team() {
    return (
        <section className="py-16 bg-gray-50" id="team">
            <div className="max-w-7xl mx-auto px-6 text-center">
                {/* Section Heading */}
                <div className="mb-12">
                    <span className="text-sm font-semibold text-blue-600 tracking-wide uppercase">
                        Our Teams
                    </span>
                    <h2 className="mt-2 text-3xl md:text-4xl font-bold text-gray-800">
                        Meet Our <span className="text-blue-600">Teams</span>
                    </h2>
                    <div className="mt-2 w-16 h-1 bg-blue-600 mx-auto rounded-full"></div>
                </div>

                {/* Team Grid */}
                <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {teamMembers.map((member, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl shadow hover:shadow-lg transition p-6 flex flex-col items-center"
                        >
                            <img
                                src={member.image}
                                alt={member.name}
                                className="w-40 h-40 object-cover rounded-lg mb-4"
                            />
                            <h3 className="text-lg font-semibold text-gray-800">
                                {member.name}
                            </h3>
                            <p className="text-sm text-blue-600">{member.role}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
