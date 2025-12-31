import axios from '../../api/axios.config.js';
import React, {useState} from 'react';

export default function ContactPage()
{
    const [formData, setFormData]=useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting]=useState(false);
    const [submissionSuccess, setSubmissionSuccess]=useState(false);

    const handleChange=(e) =>
    {
        const {id, value}=e.target;
        setFormData((prev) => ({...prev, [id]: value}));
    };

    const handleSubmit=async (e) =>
    {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmissionSuccess(false);

        await axios.post('/contact/send/message', formData);
        console.log("Contact form submitted:", formData);

        setIsSubmitting(false);
        setSubmissionSuccess(true);
        setFormData({
            name: "",
            email: "",
            phone: "",
            subject: "",
            message: "",
        });
    };

    return (
        <div className="w-full min-h-screen bg-[#0d1b2a] overflow-x-hidden">
            <style>{`
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }

                @keyframes slideInLeft {
                    from {
                        opacity: 0;
                        transform: translateX(-50px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }

                @keyframes slideInRight {
                    from {
                        opacity: 0;
                        transform: translateX(50px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }

                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-20px); }
                }

                @keyframes pulse {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.5; }
                }

                @keyframes scaleIn {
                    from {
                        opacity: 0;
                        transform: scale(0.9);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1);
                    }
                }

                .animate-fade-in-up {
                    animation: fadeInUp 0.8s ease-out forwards;
                }

                .animate-fade-in {
                    animation: fadeIn 1s ease-out forwards;
                }

                .animate-slide-in-left {
                    animation: slideInLeft 0.8s ease-out forwards;
                }

                .animate-slide-in-right {
                    animation: slideInRight 0.8s ease-out forwards;
                }

                .animate-float {
                    animation: float 3s ease-in-out infinite;
                }

                .animate-pulse {
                    animation: pulse 2s ease-in-out infinite;
                }

                .animate-scale-in {
                    animation: scaleIn 0.5s ease-out forwards;
                }

                .delay-100 { animation-delay: 0.1s; }
                .delay-200 { animation-delay: 0.2s; }
                .delay-300 { animation-delay: 0.3s; }
                .delay-400 { animation-delay: 0.4s; }
                .delay-500 { animation-delay: 0.5s; }
                .delay-600 { animation-delay: 0.6s; }

                .gradient-text {
                    background: linear-gradient(135deg, #f0ebd8 0%, #d4c5a9 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .hover-lift {
                    transition: transform 0.3s ease, box-shadow 0.3s ease;
                }

                .hover-lift:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 10px 30px rgba(240, 235, 216, 0.2);
                }

                input:focus, textarea:focus {
                    outline: none;
                    border-color: #f0ebd8;
                    box-shadow: 0 0 0 3px rgba(240, 235, 216, 0.1);
                }

                .success-message {
                    animation: scaleIn 0.5s ease-out forwards;
                }
            `}</style>

            {/* Hero Section */}
            <section className="relative pb-20 min-h-screen flex items-center justify-center overflow-hidden pt-20">
                {/* Animated Background Elements */}
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-[#f0ebd8] rounded-full blur-3xl animate-float"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-[#f0ebd8] rounded-full blur-3xl animate-float delay-300"></div>
                    <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-[#f0ebd8] rounded-full blur-3xl animate-pulse"></div>
                </div>

                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center space-y-6 mb-16 opacity-0 animate-fade-in-up">
                        <div className="inline-block px-6 py-2 bg-[#f0ebd8] text-[#0d1b2a] rounded-full text-sm font-medium">
                            Get In Touch
                        </div>
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#f0ebd8] leading-tight">
                            Let's Start a
                            <br />
                            <span className="gradient-text">Conversation</span>
                        </h1>
                        <p className="text-lg sm:text-xl text-[#f0ebd8] max-w-2xl mx-auto opacity-80">
                            We're here to help you find your perfect home away from home. Reach out to us anytime.
                        </p>
                    </div>

                    {/* Contact Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-7xl mx-auto">
                        {/* Contact Information */}
                        <div className="space-y-6 opacity-0 animate-slide-in-left delay-200">
                            {/* Email Card */}
                            <div className="bg-[#f0ebd8] p-1 rounded-2xl hover-lift">
                                <div className="border-2 border-[#0d1b2a] rounded-2xl overflow-hidden">
                                    <div className="flex flex-col sm:flex-row">
                                        <div className="w-full sm:w-1/4 bg-[#0d1b2a] flex items-center justify-center py-8 sm:py-0">
                                            <div className="w-16 h-16 bg-[#f0ebd8] rounded-full flex items-center justify-center">
                                                <svg className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#0d1b2a">
                                                    <path d="M3 3H21C21.5523 3 22 3.44772 22 4V20C22 20.5523 21.5523 21 21 21H3C2.44772 21 2 20.5523 2 20V4C2 3.44772 2.44772 3 3 3ZM20 7.23792L12.0718 14.338L4 7.21594V19H20V7.23792ZM4.51146 5L12.0619 11.662L19.501 5H4.51146Z"></path>
                                                </svg>
                                            </div>
                                        </div>
                                        <div className="w-full sm:w-3/4 p-6 space-y-2">
                                            <h3 className="text-xl font-bold text-[#0d1b2a]">Email Us</h3>
                                            <p className="text-[#0d1b2a] opacity-70">For general inquiries and support</p>
                                            <a href="mailto:gurukulhouse@gmail.com" className="text-[#0d1b2a] font-semibold hover:underline block">
                                                gurukulhouse@gmail.com
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Phone Card */}
                            <div className="bg-[#f0ebd8] p-1 rounded-2xl hover-lift">
                                <div className="border-2 border-[#0d1b2a] rounded-2xl overflow-hidden">
                                    <div className="flex flex-col sm:flex-row">
                                        <div className="w-full sm:w-1/4 bg-[#0d1b2a] flex items-center justify-center py-8 sm:py-0">
                                            <div className="w-16 h-16 bg-[#f0ebd8] rounded-full flex items-center justify-center">
                                                <svg className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#0d1b2a">
                                                    <path d="M9.36556 10.6821C10.302 12.3288 11.6712 13.698 13.3179 14.6344L14.2024 13.3961C14.4965 12.9845 15.0516 12.8573 15.4956 13.0998C16.9024 13.8683 18.4571 14.3353 20.0789 14.4637C20.599 14.5049 21 14.9389 21 15.4606V19.9234C21 20.4361 20.6122 20.8657 20.1022 20.9181C19.5723 20.9726 19.0377 21 18.5 21C9.93959 21 3 14.0604 3 5.5C3 4.96227 3.02742 4.42771 3.08189 3.89776C3.1343 3.38775 3.56394 3 4.07665 3H8.53942C9.0611 3 9.49513 3.40104 9.5363 3.92109C9.66467 5.54288 10.1317 7.09764 10.9002 8.50444C11.1427 8.9484 11.0155 9.50354 10.6039 9.79757L9.36556 10.6821ZM6.84425 10.0252L8.7442 8.66809C8.20547 7.50514 7.83628 6.27183 7.64727 5H5.00907C5.00303 5.16632 5 5.333 5 5.5C5 12.9558 11.0442 19 18.5 19C18.667 19 18.8337 18.997 19 18.9909V16.3527C17.7282 16.1637 16.4949 15.7945 15.3319 15.2558L13.9748 17.1558C13.4258 16.9425 12.8956 16.6915 12.3874 16.4061L12.3293 16.373C10.3697 15.2587 8.74134 13.6303 7.627 11.6707L7.59394 11.6126C7.30849 11.1044 7.05754 10.5742 6.84425 10.0252Z"></path>
                                                </svg>
                                            </div>
                                        </div>
                                        <div className="w-full sm:w-3/4 p-6 space-y-2">
                                            <h3 className="text-xl font-bold text-[#0d1b2a]">Call Our Helpline</h3>
                                            <p className="text-[#0d1b2a] opacity-70">Connect with our admissions team</p>
                                            <a href="tel:+918989140402" className="text-[#0d1b2a] font-semibold hover:underline block">
                                                +91 8989140402
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Location Card */}
                            <div className="bg-[#f0ebd8] p-1 rounded-2xl hover-lift">
                                <div className="border-2 border-[#0d1b2a] rounded-2xl overflow-hidden">
                                    <div className="flex flex-col sm:flex-row">
                                        <div className="w-full sm:w-1/4 bg-[#0d1b2a] flex items-center justify-center py-8 sm:py-0">
                                            <div className="w-16 h-16 bg-[#f0ebd8] rounded-full flex items-center justify-center">
                                                <svg className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#0d1b2a">
                                                    <path d="M12 20.8995L16.9497 15.9497C19.6834 13.2161 19.6834 8.78392 16.9497 6.05025C14.2161 3.31658 9.78392 3.31658 7.05025 6.05025C4.31658 8.78392 4.31658 13.2161 7.05025 15.9497L12 20.8995ZM12 23.7279L5.63604 17.364C2.12132 13.8492 2.12132 8.15076 5.63604 4.63604C9.15076 1.12132 14.8492 1.12132 18.364 4.63604C21.8787 8.15076 21.8787 13.8492 18.364 17.364L12 23.7279ZM12 13C13.1046 13 14 12.1046 14 11C14 9.89543 13.1046 9 12 9C10.8954 9 10 9.89543 10 11C10 12.1046 10.8954 13 12 13ZM12 15C9.79086 15 8 13.2091 8 11C8 8.79086 9.79086 7 12 7C14.2091 7 16 8.79086 16 11C16 13.2091 14.2091 15 12 15Z"></path>
                                                </svg>
                                            </div>
                                        </div>
                                        <div className="w-full sm:w-3/4 p-6 space-y-2">
                                            <h3 className="text-xl font-bold text-[#0d1b2a]">Visit Our Office</h3>
                                            <p className="text-[#0d1b2a] opacity-70">Schedule an appointment to visit us</p>
                                            <p className="text-[#0d1b2a] font-semibold">
                                                Jagdalpur, Chhattisgarh, India
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Hours Card */}
                            <div className="bg-[#f0ebd8] p-1 rounded-2xl hover-lift">
                                <div className="border-2 border-[#0d1b2a] rounded-2xl overflow-hidden">
                                    <div className="flex flex-col sm:flex-row">
                                        <div className="w-full sm:w-1/4 bg-[#0d1b2a] flex items-center justify-center py-8 sm:py-0">
                                            <div className="w-16 h-16 bg-[#f0ebd8] rounded-full flex items-center justify-center">
                                                <svg className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#0d1b2a">
                                                    <path d="M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM13 12V7H11V14H17V12H13Z"></path>
                                                </svg>
                                            </div>
                                        </div>
                                        <div className="w-full sm:w-3/4 p-6 space-y-2">
                                            <h3 className="text-xl font-bold text-[#0d1b2a]">Office Hours</h3>
                                            <p className="text-[#0d1b2a] opacity-70">We're available to help</p>
                                            <p className="text-[#0d1b2a] font-semibold">
                                                Mon - Sat: 9:00 AM - 6:00 PM
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="bg-[#f0ebd8] rounded-3xl p-1 shadow-2xl">
                            <div className="bg-[#0d1b2a] rounded-3xl p-8">
                                <h2 className="text-3xl text-[#f0ebd8] font-bold mb-6">
                                    Send Us a Message
                                </h2>

                                {submissionSuccess
                                    &&(
                                        <div className="mb-6 bg-green-500/20 border border-green-400 text-green-300 p-4 rounded-xl">
                                            Message sent successfully! We’ll contact you soon.
                                        </div>
                                    )}

                                <form onSubmit={handleSubmit} className="space-y-5">
                                    {["name", "email", "phone", "subject"].map((field) => (
                                        <input
                                            key={field}
                                            id={field}
                                            value={formData[field]}
                                            onChange={handleChange}
                                            required
                                            placeholder={field.charAt(0).toUpperCase()+field.slice(1)}
                                            className="w-full px-4 py-3 rounded-xl bg-[#f0ebd8] text-[#0d1b2a] focus:ring-2 focus:ring-[#f0ebd8]/60 outline-none"
                                        />
                                    ))}

                                    <textarea
                                        id="message"
                                        rows={5}
                                        required
                                        placeholder="Your Message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-xl bg-[#f0ebd8] text-[#0d1b2a] focus:ring-2 focus:ring-[#f0ebd8]/60 outline-none resize-none"
                                    />

                                    <button
                                        disabled={isSubmitting}
                                        className="w-full py-4 rounded-xl bg-gradient-to-r from-[#f0ebd8] to-[#cfc4a3] text-[#0d1b2a] font-bold text-lg hover:opacity-90 transition disabled:opacity-50"
                                    >
                                        {isSubmitting? "Sending...":"Send Message"}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Contact Us Section */}
            <section className="w-full bg-[#f0ebd8] py-16 lg:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12 space-y-4 opacity-0 animate-fade-in-up">
                        <div className="inline-block px-6 py-2 bg-[#0d1b2a] text-[#f0ebd8] rounded-full text-sm font-medium">
                            Why Reach Out
                        </div>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0d1b2a]">
                            We're Here to Help You Succeed
                        </h2>
                        <p className="text-lg text-[#0d1b2a] opacity-80 max-w-2xl mx-auto">
                            Your questions and concerns matter to us. Let's work together to find the perfect solution.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                        {[
                            {icon: <path d="M21 8C22.1046 8 23 8.89543 23 10V14C23 15.1046 22.1046 16 21 16H19.9381C19.446 19.9463 16.0796 23 12 23V21C15.3137 21 18 18.3137 18 15V9C18 5.68629 15.3137 3 12 3C8.68629 3 6 5.68629 6 9V16H3C1.89543 16 1 15.1046 1 14V10C1 8.89543 1.89543 8 3 8H4.06189C4.55399 4.05369 7.92038 1 12 1C16.0796 1 19.446 4.05369 19.9381 8H21ZM7.75944 15.7849L8.81958 14.0887C9.74161 14.6662 10.8318 15 12 15C13.1682 15 14.2584 14.6662 15.1804 14.0887L16.2406 15.7849C15.0112 16.5549 13.5576 17 12 17C10.4424 17 8.98882 16.5549 7.75944 15.7849Z"></path>, title: "Admissions Guidance", desc: "Get personalized help with the application process"},
                            {icon: <path d="M21 16.42V19.9561C21 20.4811 20.5941 20.9167 20.0705 20.9537C19.6331 20.9846 19.2763 21 19 21C10.1634 21 3 13.8366 3 5C3 4.72371 3.01545 4.36687 3.04635 3.9295C3.08337 3.40588 3.51894 3 4.04386 3H7.5801C7.83678 3 8.05176 3.19442 8.07753 3.4498C8.10067 3.67907 8.12218 3.86314 8.14207 4.00202C8.34435 5.41472 8.75753 6.75936 9.3487 8.00303C9.44359 8.20265 9.38171 8.44159 9.20185 8.57006L7.04355 10.1118C8.35752 13.1811 10.8189 15.6425 13.8882 16.9565L15.4271 14.8019C15.5572 14.6199 15.799 14.5573 16.001 14.6532C17.2446 15.2439 18.5891 15.6566 20.0016 15.8584C20.1396 15.8782 20.3225 15.8995 20.5502 15.9225C20.8056 15.9483 21 16.1633 21 16.42Z"></path>, title: "24/7 Support", desc: "Round-the-clock assistance for all your queries"},
                            {icon: <path d="M21 3C21.5523 3 22 3.44772 22 4V20.0066C22 20.5552 21.5447 21 21.0082 21H2.9918C2.44405 21 2 20.5551 2 20.0066V19H20V7.3L12 14.5L2 5.5V4C2 3.44772 2.44772 3 3 3H21ZM8 15V17H0V15H8ZM5 10V12H0V10H5ZM19.5659 5H4.43414L12 11.7L19.5659 5Z"></path>, title: "Feedback & Suggestions", desc: "Share your thoughts to help us improve"},
                        ].map((item, idx) => (
                            <div
                                key={idx}
                                className="bg-white p-6 rounded-2xl hover-lift opacity-0 animate-fade-in-up"
                                style={{animationDelay: `${(idx+1)*150}ms`}}
                            >
                                <div className="w-12 h-12 bg-[#0d1b2a] text-[#f0ebd8] rounded-full flex items-center justify-center mb-4">
                                    <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                        {item.icon}
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-[#0d1b2a] mb-2">{item.title}</h3>
                                <p className="text-[#0d1b2a] opacity-80">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}