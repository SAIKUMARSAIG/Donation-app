import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Heart, Package, MapPin, Phone, Clipboard, ArrowRight, Upload, Image as ImageIcon } from "lucide-react";

const Donate = () => {
    const { token } = useAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        donationType: "",
        description: "",
        quantity: "",
        pickupAddress: "",
        contactNumber: "",
        image: "" // Base64 string
    });
    const [loading, setLoading] = useState(false);
    const [imagePreview, setImagePreview] = useState(null);

    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) { // 5MB limit check on frontend
                setError("Image is too large. Please choose an image under 5MB.");
                return;
            }
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData({ ...formData, image: reader.result }); // Base64 string
                setImagePreview(reader.result);
                setError("");
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!token) {
            navigate("/login");
            return;
        }
        setLoading(true);
        setError("");
        
        try {
            const response = await fetch("http://localhost:8081/api/v1/donations", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });
            if (response.ok) {
                navigate("/campaigns"); 
            } else {
                const errData = await response.json().catch(() => ({}));
                setError(errData.message || "Failed to create donation. Please try again.");
            }
        } catch (error) {
            console.error("Error creating donation:", error);
            setError("Network error. Please check your connection.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                    <div className="bg-gradient-to-r from-rose-500 to-orange-500 px-6 py-8 md:px-8 md:py-10 text-white text-center">
                        <Heart className="h-10 w-10 md:h-12 md:w-12 mx-auto mb-4 text-white animate-pulse" />
                        <h1 className="text-2xl md:text-3xl font-bold mb-2">Make a Donation</h1>
                        <p className="text-rose-100 text-base md:text-lg">Your generosity brings hope to those in need.</p>
                    </div>
                    
                    {error && (
                        <div className="mx-6 mt-6 md:mx-8 md:mt-8 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-center">
                            {error}
                        </div>
                    )}
                    
                    <form onSubmit={handleSubmit} className="px-6 py-8 md:px-8 md:py-10 space-y-6 md:space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                            <div className="space-y-2">
                                <label className="flex items-center text-sm font-medium text-gray-700">
                                    <Package className="w-4 h-4 mr-2 text-rose-500" />
                                    Donation Type
                                </label>
                                <select
                                    name="donationType"
                                    required
                                    value={formData.donationType}
                                    onChange={handleChange}
                                    className="w-full rounded-xl border-gray-200 focus:border-rose-500 focus:ring-rose-500 py-3 px-4 bg-gray-50 transition-colors"
                                >
                                    <option value="">Select Type</option>
                                    <option value="FOOD">Food</option>
                                    <option value="CLOTHES">Clothes</option>
                                    <option value="MONEY">Money</option>
                                    <option value="MEDICAL">Medical Supplies</option>
                                    <option value="OTHER">Other</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="flex items-center text-sm font-medium text-gray-700">
                                    <Clipboard className="w-4 h-4 mr-2 text-rose-500" />
                                    Quantity / Amount
                                </label>
                                <input
                                    name="quantity"
                                    type="text"
                                    required
                                    value={formData.quantity}
                                    onChange={handleChange}
                                    className="w-full rounded-xl border-gray-200 focus:border-rose-500 focus:ring-rose-500 py-3 px-4 bg-gray-50 transition-colors"
                                    placeholder="e.g. 5kg, 2 bags, $100"
                                />
                            </div>
                        </div>

                        {/* Image Upload Section */}
                        <div className="space-y-2">
                            <label className="flex items-center text-sm font-medium text-gray-700">
                                <ImageIcon className="w-4 h-4 mr-2 text-rose-500" />
                                Item Image
                            </label>
                            <div className="flex items-center justify-center w-full">
                                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-200 border-dashed rounded-xl cursor-pointer bg-gray-50 hover:bg-white hover:border-rose-400 transition-all group overflow-hidden relative">
                                    {imagePreview ? (
                                        <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="flex flex-col items-center justify-center pt-5 pb-6 text-gray-400 group-hover:text-rose-500">
                                            <Upload className="w-8 h-8 mb-3" />
                                            <p className="mb-2 text-sm"><span className="font-semibold">Click to upload</span></p>
                                        </div>
                                    )}
                                    <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                                </label>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="flex items-center text-sm font-medium text-gray-700">
                                <Clipboard className="w-4 h-4 mr-2 text-rose-500" />
                                Description
                            </label>
                            <textarea
                                name="description"
                                required
                                value={formData.description}
                                onChange={handleChange}
                                rows="3"
                                className="w-full rounded-xl border-gray-200 focus:border-rose-500 focus:ring-rose-500 py-3 px-4 bg-gray-50 transition-colors"
                                placeholder="Describe the items you are donating..."
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                            <div className="space-y-2">
                                <label className="flex items-center text-sm font-medium text-gray-700">
                                    <MapPin className="w-4 h-4 mr-2 text-rose-500" />
                                    Pickup Address
                                </label>
                                <textarea
                                    name="pickupAddress"
                                    required
                                    value={formData.pickupAddress}
                                    onChange={handleChange}
                                    rows="2"
                                    className="w-full rounded-xl border-gray-200 focus:border-rose-500 focus:ring-rose-500 py-3 px-4 bg-gray-50 transition-colors"
                                    placeholder="Full address for pickup"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="flex items-center text-sm font-medium text-gray-700">
                                    <Phone className="w-4 h-4 mr-2 text-rose-500" />
                                    Contact Number
                                </label>
                                <input
                                    name="contactNumber"
                                    type="text"
                                    required
                                    value={formData.contactNumber}
                                    onChange={handleChange}
                                    className="w-full rounded-xl border-gray-200 focus:border-rose-500 focus:ring-rose-500 py-3 px-4 bg-gray-50 transition-colors"
                                    placeholder="Your phone number"
                                />
                            </div>
                        </div>

                        <div className="pt-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full flex items-center justify-center py-3 md:py-4 px-8 border border-transparent rounded-xl shadow-lg text-lg font-medium text-white bg-gradient-to-r from-rose-500 to-orange-500 hover:from-rose-600 hover:to-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500 disabled:opacity-50 disabled:cursor-not-allowed transform transition-all hover:-translate-y-1"
                            >
                                {loading ? "Processing..." : "Submit Donation"}
                                {!loading && <ArrowRight className="ml-2 h-5 w-5" />}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Donate;
