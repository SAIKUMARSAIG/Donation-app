import { Link } from "react-router-dom";
import { Heart, ShieldCheck, Truck, Users } from "lucide-react";

const Home = () => {
    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-white pt-10 pb-16 md:pt-16 md:pb-32">
                <div className="absolute inset-x-0 top-0 h-full bg-gradient-to-b from-rose-50/50 to-white transform -skew-y-2 origin-top-left -z-10" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
                        <div className="mb-12 lg:mb-0">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-100 text-rose-600 font-medium text-sm mb-6">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
                                </span>
                                Empowering Communities
                            </div>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                                Make a Difference <br />
                                <span className="bg-gradient-to-r from-rose-500 to-orange-500 bg-clip-text text-transparent">
                                    One Donation at a Time
                                </span>
                            </h1>
                            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl">
                                Join our community of changemakers. Donate food, clothes, and essentials to those in need. Simple, transparent, and impactful.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link
                                    to="/donate"
                                    className="px-8 py-4 rounded-full bg-gradient-to-r from-rose-500 to-orange-500 text-white font-semibold text-lg hover:shadow-xl hover:shadow-rose-500/30 transition-all transform hover:-translate-y-1 text-center"
                                >
                                    Start Donating
                                </Link>
                                <Link
                                    to="/about"
                                    className="px-8 py-4 rounded-full bg-white text-gray-700 font-semibold text-lg border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all text-center"
                                >
                                    Learn More
                                </Link>
                            </div>
                        </div>
                        <div className="relative mt-8 lg:mt-0">
                            <div className="absolute -inset-4 bg-gradient-to-r from-rose-500 to-orange-500 rounded-2xl opacity-20 blur-2xl animate-pulse"></div>
                            <img
                                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                                alt="Volunteers helping"
                                className="relative rounded-2xl shadow-2xl w-full object-cover h-64 md:h-96 lg:h-[500px]"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-16 md:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12 md:mb-16">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Why Choose GiveHope?</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            We ensure your donations reach the right people in the most efficient way possible.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                icon: <Truck className="h-8 w-8 text-rose-500" />,
                                title: "Easy Pickup",
                                description: "Schedule a pickup from your doorstep at your convenience."
                            },
                            {
                                icon: <ShieldCheck className="h-8 w-8 text-rose-500" />,
                                title: "Verified NGOs",
                                description: "We partner with verified NGOs to ensure transparency."
                            },
                            {
                                icon: <Users className="h-8 w-8 text-rose-500" />,
                                title: "Impact Tracking",
                                description: "See the impact of your donations with real-time updates."
                            }
                        ].map((feature, idx) => (
                            <div key={idx} className="p-8 rounded-2xl bg-gray-50 hover:bg-rose-50/50 transition-colors border border-gray-100 hover:border-rose-100">
                                <div className="bg-white p-4 rounded-xl inline-block shadow-sm mb-6">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                                <p className="text-gray-600">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
