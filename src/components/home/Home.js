import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import mover1 from '../../assets/mover1.jpg'
import mover2 from '../../assets/mover2.jpg'
import mover3 from '../../assets/mover3.jpg'
import mover4 from '../../assets/mover4.jpg'
import mover5 from '../../assets/mover5.jpg'

export function Home() {
    return (
        <div id="home">
            <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                navigation
                pagination={{ clickable: true }}
                autoplay={{ delay: 1000 }}
                loop={true}
                speed={3000} // 👈 makes slide smooth
                className="w-full h-[600px]"
            >
                {/* Slide 1 */}
                <SwiperSlide className="relative">
                    <img
                        src={mover1}
                        alt="Slide 1"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white text-center p-6">
                        <h2 className="text-3xl md:text-5xl font-bold mb-4">Professional Packers & Movers</h2>
                        <p className="text-lg md:text-xl max-w-2xl">
                            We move your world with care and trust.
                        </p>
                    </div>
                </SwiperSlide>

                {/* Slide 2 */}
                <SwiperSlide className="relative">
                    <img
                        src={mover2}
                        alt="Slide 2"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-white text-center p-6">
                        <h2 className="text-3xl md:text-5xl font-bold mb-4">Safe & Secure Transport</h2>
                        <p className="text-lg md:text-xl max-w-2xl">
                            Delivering your belongings with guaranteed safety.
                        </p>
                    </div>
                </SwiperSlide>

                {/* Slide 3 */}
                <SwiperSlide className="relative">
                    <img
                        src={mover3}
                        alt="Slide 3"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-white text-center p-6">
                        <h2 className="text-3xl md:text-5xl font-bold mb-4">Fast & Reliable Service</h2>
                        <p className="text-lg md:text-xl max-w-2xl">
                            On-time delivery, every time.
                        </p>
                    </div>
                </SwiperSlide>

                {/* Slide 4 */}
                <SwiperSlide className="relative">
                    <img
                        src={mover4}
                        alt="Slide 4"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-white text-center p-6">
                        <h2 className="text-3xl md:text-5xl font-bold mb-4">Expert Packing Team</h2>
                        <p className="text-lg md:text-xl max-w-2xl">
                            Our professionals pack with precision and care.
                        </p>
                    </div>
                </SwiperSlide>

                {/* Slide 5 */}
                <SwiperSlide className="relative">
                    <img
                        src={mover5}
                        alt="Slide 5"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-white text-center p-6">
                        <h2 className="text-3xl md:text-5xl font-bold mb-4">Affordable Prices</h2>
                        <p className="text-lg md:text-xl max-w-2xl">
                            Quality moving service at the best rates.
                        </p>
                    </div>
                </SwiperSlide>
            </Swiper>
        </div>
    );
}
