import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { Package, MapPin, Calendar, Clock } from "lucide-react";

const Campaigns = () => {
    const { token } = useAuth();
    const [donations, setDonations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
         // Fetch all donations (public) or my donations if logged in - simplistic approach
        // For now let's fetch all donations to show activity
        const fetchDonations = async () => {
            try {
                // If we had a public endpoint we'd use it. Assuming getAll endpoint requires auth or is public.
                // Based on controller, it seems authenticated. Let's assume we want to show 'My Donations' if logged in,
                // or a list of needed donations if we had that feature. 
                // Let's implement 'My Donations' view for now, or Public feed.
                // The controller has `getAllDonations` which is authenticated.
                
                if (!token) {
                    setLoading(false);
                    return; 
                }

                const response = await fetch("http://localhost:8081/api/v1/donations", {
                    headers: {
                        "Authorization": `Bearer ${token}`
                    }
                });
                
                if (response.ok) {
                    const data = await response.json();
                    setDonations(data);
                } else if (response.status === 403 || response.status === 401) {
                    // Token invalid or user not found (e.g. DB changed)
                    localStorage.removeItem("token");
                    window.location.href = "/login";
                } else {
                    setError("Failed to fetch donations. Server might be down.");
                    console.error("Failed to fetch donations");
                }
            } catch (error) {
                setError("Unable to connect to server. Please try again later.");
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchDonations();
    }, [token]);

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-8 md:mb-12">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 md:mb-4">Donation History</h1>
                    <p className="text-lg md:text-xl text-gray-600">Track your contributions to the community</p>
                </div>

                {!token ? (
                    <div className="text-center py-20 bg-white rounded-2xl shadow-sm">
                        <p className="text-xl text-gray-600 mb-6">Please log in to view donations.</p>
                        <a href="/login" className="inline-block px-6 py-3 rounded-full bg-rose-500 text-white font-medium hover:bg-rose-600 transition-colors">Log In</a>
                    </div>
                ) : loading ? (
                    <div className="flex justify-center py-20">
                         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500"></div>
                    </div>
                ) : error ? (
                    <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-red-100">
                        <p className="text-red-500 text-lg mb-4">{error}</p>
                        <button 
                            onClick={() => window.location.reload()} 
                            className="inline-block px-6 py-2 rounded-full border border-red-200 text-red-600 hover:bg-red-50 transition-colors"
                        >
                            Retry
                        </button>
                    </div>
                ) : donations.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-2xl shadow-sm">
                        <p className="text-gray-500 text-lg">No donations found yet.</p>
                        <a href="/donate" className="mt-4 inline-block text-rose-500 font-medium hover:underline">Make your first donation</a>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {donations.map((donation) => (
                            <div key={donation.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden border border-gray-100 flex flex-col h-full">
                                {donation.image && (
                                    <div className="h-48 w-full overflow-hidden bg-gray-100">
                                        <img 
                                            src={donation.image} 
                                            alt={donation.description} 
                                            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                                        />
                                    </div>
                                )}
                                <div className="p-6 flex-1 flex flex-col">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-rose-50 text-rose-600 border border-rose-100">
                                            {donation.donationType}
                                        </div>
                                        <span className={`text-xs font-semibold px-2 py-1 rounded ${
                                            donation.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                                        }`}>
                                            {donation.status}
                                        </span>
                                    </div>
                                    
                                    <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">{donation.description}</h3>
                                    
                                    <div className="space-y-3 text-sm text-gray-600 mt-auto">
                                         <div className="flex items-center gap-2">
                                            <Package className="h-4 w-4 text-gray-400" />
                                            <span>{donation.quantity}</span>
                                        </div>
                                         <div className="flex items-center gap-2">
                                            <MapPin className="h-4 w-4 text-gray-400" />
                                            <span className="truncate">{donation.pickupAddress}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Calendar className="h-4 w-4 text-gray-400" />
                                            <span>{new Date(donation.createdAt).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Campaigns;
