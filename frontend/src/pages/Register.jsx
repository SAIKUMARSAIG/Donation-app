import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Mail, Lock, User, ArrowRight, Star } from "lucide-react";

const Register = () => {
    const [formData, setFormData] = useState({
        firstname: "",
        lastname: "",
        email: "",
        password: ""
    });
    const { register } = useAuth();
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            await register(formData.firstname, formData.lastname, formData.email, formData.password);
        } catch (err) {
            setError("Registration failed. Please try again.");
        }
    };

    return (
        <div className="min-h-[calc(100vh-64px)] flex bg-white">
            {/* Left Side - Image */}
            <div className="hidden lg:flex lg:w-1/2 relative bg-gray-900">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/90 to-purple-500/90 mix-blend-multiply z-10" />
                <img 
                    src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                    alt="Volunteers Group" 
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex flex-col justify-center px-12 z-20 text-white">
                    <div className="bg-white/20 backdrop-blur-md p-4 rounded-2xl w-fit mb-6">
                        <Star className="h-10 w-10 text-white" fill="white" />
                    </div>
                    <h1 className="text-5xl font-bold mb-6 leading-tight">Be part of<br/>Something Bigger</h1>
                    <p className="text-lg text-indigo-100 max-w-md">Start your journey today. Join thousands of others who are making a real impact in the world.</p>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-16">
                <div className="max-w-md w-full space-y-10">
                    <div className="text-center lg:text-left">
                        <h2 className="text-3xl font-bold text-gray-900">Create Account</h2>
                        <p className="mt-2 text-sm text-gray-600">
                            Join our community of changemakers
                        </p>
                    </div>
                    {error && (
                        <div className="bg-red-50 text-red-500 p-4 rounded-xl text-sm flex items-center">
                            <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2"></span>
                            {error}
                        </div>
                    )}
                    <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
                        <div className="flex gap-4">
                            <div className="relative w-1/2 group">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none transition-colors group-focus-within:text-rose-500">
                                    <User className="h-5 w-5 text-gray-400 group-focus-within:text-rose-500" />
                                </div>
                                <input
                                    name="firstname"
                                    type="text"
                                    required
                                    value={formData.firstname}
                                    onChange={handleChange}
                                    className="appearance-none block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all duration-200"
                                    placeholder="First Name"
                                />
                            </div>
                            <div className="relative w-1/2 group">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none transition-colors group-focus-within:text-rose-500">
                                    <User className="h-5 w-5 text-gray-400 group-focus-within:text-rose-500" />
                                </div>
                                <input
                                    name="lastname"
                                    type="text"
                                    required
                                    value={formData.lastname}
                                    onChange={handleChange}
                                    className="appearance-none block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all duration-200"
                                    placeholder="Last Name"
                                />
                            </div>
                        </div>
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none transition-colors group-focus-within:text-rose-500">
                                <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-rose-500" />
                            </div>
                            <input
                                name="email"
                                type="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="appearance-none block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all duration-200"
                                placeholder="Email address"
                            />
                        </div>
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none transition-colors group-focus-within:text-rose-500">
                                <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-rose-500" />
                            </div>
                            <input
                                name="password"
                                type="password"
                                required
                                value={formData.password}
                                onChange={handleChange}
                                className="appearance-none block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all duration-200"
                                placeholder="Password"
                            />
                        </div>

                        <div className="pt-2">
                            <button
                                type="submit"
                                className="group relative w-full flex justify-center py-3.5 px-4 border border-transparent text-sm font-semibold rounded-xl text-white bg-gradient-to-r from-rose-500 to-orange-500 hover:from-rose-600 hover:to-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500 transform transition-all hover:-translate-y-0.5 shadow-lg shadow-rose-500/30"
                            >
                                Sign Up
                                 <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </form>
                    <div className="text-center">
                        <p className="text-sm text-gray-600">
                            Already have an account?{" "}
                            <Link to="/login" className="font-semibold text-rose-600 hover:text-rose-500 hover:underline">
                                Sign in
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
