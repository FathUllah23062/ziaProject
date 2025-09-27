import { FaPhoneAlt, FaEnvelope, FaClock } from "react-icons/fa";
import { FaMapMarkerAlt } from "react-icons/fa";

export default function ContactPage() {
    return (
        <div className="px-6 py-12 max-w-7xl mx-auto" id='contact'>
            {/* Heading */}
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                    Contact <span className="text-blue-600">Us</span>
                </h2>
                <p className="mt-2 text-gray-600">
                    Get in touch with us for moving, storage, or support.
                </p>
            </div>
            {/* Contact Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="bg-black/70 p-6 rounded-lg">
                    <form className="flex flex-col space-y-4">
                        <input
                            type="text"
                            placeholder="Name"
                            className="p-2 rounded bg-white text-black"
                        />
                        <input
                            type="text"
                            placeholder="Phone Number"
                            className="p-2 rounded bg-white text-black"
                        />
                        <input
                            type="email"
                            placeholder="Email"
                            className="p-2 rounded bg-white text-black"
                        />
                        <button className="bg-blue-600 text-white py-2 px-4 rounded font-semibold hover:bg-blue-700">
                            BOOK YOUR MOVE
                        </button>
                    </form>
                </div>


                {/* Right - Contact Info */}
                <div className="flex flex-col justify-center space-y-6">
                    {/* Phone */}
                    <div className="flex items-center space-x-3">
                        <span className="bg-blue-600 p-3 rounded-full">
                            <FaPhoneAlt className="text-white text-lg" />
                        </span>
                        <p className="text-gray-800">+971501436952</p>
                    </div>

                    {/* Email */}
                    <div className="flex items-center space-x-3">
                        <span className="bg-blue-600 p-3 rounded-full">
                            <FaEnvelope className="text-white text-lg" />
                        </span>
                        <p className="text-gray-800">Ziakhan.on@gmail.com</p>
                    </div>

                    {/* Location */}
                    <div className="flex items-center space-x-3">
                        <span className="bg-blue-600 p-3 rounded-full">
                            <FaMapMarkerAlt className="text-white text-lg" />
                        </span>
                        <p className="text-gray-800">
                            Business Central Towers – Al Sufouh – Al Sufouh 2 – Dubai
                        </p>
                    </div>

                    {/* Timing */}
                    <div className="flex items-center space-x-3">
                        <span className="bg-blue-600 p-3 rounded-full">
                            <FaClock className="text-white text-lg" />
                        </span>
                        <p className="text-gray-800">
                            24/7
                        </p>
                    </div>
                </div>
            </div>

            {/* Maps Section */}
            <div className="mt-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14455.653495107505!2d55.146657100000006!3d25.07092505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f6cafb98a0725%3A0x6a2dec1aef8cd997!2sJumeirah%20Lake%20Towers%20-%20Dubai%20-%20United%20Arab%20Emirates!5e0!3m2!1sen!2s!4v1757913077051!5m2!1sen!2s"
                        referrerpolicy="no-referrer-when-downgrade"
                        className="w-full h-64 rounded-lg border-0"
                        loading="lazy"

                    ></iframe>
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3609.453550929423!2d55.3243749!3d25.2216444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5d63e41a9e73%3A0x75b3cf77ad9a188a!2sX%204%20Car%20Rental!5e0!3m2!1sen!2s!4v1757913246166!5m2!1sen!2s"
                        referrerpolicy="no-referrer-when-downgrade"
                        className="w-full h-64 rounded-lg border-0"
                        loading="lazy"
                    ></iframe>
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7226.2013406115275!2d55.17560355!3d25.09845335!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f6b70aa43a969%3A0xedb6cd6c6b07a07d!2sAl%20Barsha%20-%20Barsha%20Heights%20-%20Dubai%20-%20United%20Arab%20Emirates!5e0!3m2!1sen!2s!4v1757912807882!5m2!1sen!2s"
                        referrerpolicy="no-referrer-when-downgrade"
                        className="w-full h-64 rounded-lg border-0"
                        loading="lazy"
                    >
                    </iframe>
                </div>
            </div>
        </div>
    );
}
