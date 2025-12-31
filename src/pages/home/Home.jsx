import React, {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import img1 from '../../assets/img1.jpg';
import img2 from '../../assets/img2.jpg';
import img3 from '../../assets/img3.jpg';
import img4 from '../../assets/img4.jpg';
export default function Home()
{
    const faqData=[
        {
            id: 1,
            question: "What makes Gurukul House different from other hostels?",
            answer:
                "Gurukul House focuses on discipline, comfort, and a study-friendly environment with modern facilities and personal care.",
        },
        {
            id: 2,
            question: "What are the accommodation options available?",
            answer:
                "We offer shared and private rooms with well-ventilated spaces, comfortable beds, and regular housekeeping.",
        },
        {
            id: 3,
            question: "Are meals included in the accommodation?",
            answer:
                "Yes, nutritious and hygienic meals are included, prepared keeping students’ health and taste in mind.",
        },
        {
            id: 4,
            question: "What study facilities are available?",
            answer:
                "Dedicated study rooms, high-speed internet, and a peaceful atmosphere are provided for focused learning.",
        },
        {
            id: 5,
            question: "Is there a curfew or specific rules?",
            answer:
                "Yes, we follow structured timings to ensure safety and discipline while still being student-friendly.",
        },
        {
            id: 6,
            question: "How do I apply for accommodation?",
            answer:
                "You can apply by contacting us directly via phone, email, or through the enquiry form on our website.",
        },
        {
            id: 7,
            question: "What security measures are in place?",
            answer:
                "The hostel is equipped with CCTV surveillance, secure entry systems, and on-site staff support.",
        },
        {
            id: 8,
            question: "Are there any additional facilities?",
            answer:
                "Yes, we provide laundry services, common areas, recreational spaces, and regular maintenance support.",
        },
    ];


    const [openFaq, setOpenFaq]=useState(null);
    const navigate=useNavigate();
    const toggleFaq=(id) =>
    {
        setOpenFaq(openFaq===id? null:id);

    };

    return (
        <main className='w-full h-full overflow-x-hidden'>
            {/* Hero Section */}
            <section
                style={{
                    backgroundImage: "url('/main1.png')",
                    backgroundPosition: "center",
                    backgroundSize: "cover"
                }}
                className='min-h-screen pt-10 w-full bg-linear-to-br from-[#0d1b2a] to-[#1b263b] relative'>
                <div className='container mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-0 min-h-screen flex flex-col lg:flex-row items-center gap-8 lg:gap-12'>
                    {/* Text Content */}
                    <div className='w-full lg:w-1/2 flex flex-col gap-4 sm:gap-6 lg:gap-8 text-center lg:text-left'>
                        <div className='space-y-2 sm:space-y-4'>
                            <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-[#f0ebd8]'>
                                <span className='font-bold block mb-2'>Find Your Path</span>
                                <span className='block'>to Academic</span>
                                <span className='font-bold bg-[#f0ebd8] text-[#0d1b2a] inline-block px-3 py-1 mt-2'>Excellence</span>
                            </h1>
                        </div>
                        <p className='text-[#f0ebd8] text-sm sm:text-base lg:text-lg xl:text-xl max-w-xl mx-auto lg:mx-0'>
                            Join thousands of students who have found their home away from home at Gurukul House.
                        </p>
                        <div className='flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start'>
                            <button onClick={() => navigate('/hostel')} className='bg-[#f0ebd8] text-[#0d1b2a] px-6 sm:px-8 lg:px-12 text-base sm:text-lg lg:text-xl py-3 lg:py-4 rounded-full hover:bg-opacity-90 transition-all font-medium'>
                                Explore Hostels
                            </button>

                        </div>
                    </div>

                    {/* Image Content */}
                    <div className='w-full lg:w-1/2 flex justify-center items-center'>
                        <div className='relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-112.5 lg:h-112.5'>
                            <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 border-4 border-[#f0ebd8] rounded-t-full overflow-hidden bg-[#f0ebd8]'>
                                <div className='w-full h-full '>
                                    <img src='/room1.jpg' alt='Hostel' className='w-full h-full object-cover' />
                                </div>
                            </div>
                            <div className='absolute bottom-0 left-0 w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-40 lg:h-40 rounded-full overflow-hidden border-4 border-[#f0ebd8] '>
                                <img src="/room2.jpg" alt="" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className='w-full bg-[#0d1b2a]'>
                <div className='container mx-auto flex flex-col lg:flex-row min-h-100 lg:min-h-125'>
                    <div className='w-full lg:w-2/5 h-64 sm:h-80 lg:h-125 relative overflow-hidden lg:rounded-tr-[200px]'>
                        <div className='w-full h-full '>
                            <img src="/room3.jpg" alt="" className='h-full w-full object-cover' />
                        </div>
                    </div>
                    <div className='w-full lg:w-3/5 flex justify-center items-center p-6 sm:p-8 lg:p-12'>
                        <div className='max-w-2xl text-[#f0ebd8] space-y-4 sm:space-y-6'>
                            <h2 className='text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold'>
                                A Comfortable Place to Live, Learn & Grow
                            </h2>
                            <p className='text-sm sm:text-base lg:text-lg leading-relaxed'>
                                Welcome to GuruKul — a safe, affordable, and friendly hostel designed for students and working professionals. Experience comfort, community, and peace of mind away from home.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className='w-full bg-[#f0ebd8] py-12 sm:py-16 lg:py-24'>
                <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
                    <div className='text-center mb-8 sm:mb-12 lg:mb-16 space-y-3 sm:space-y-4'>
                        <h2 className='text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-[#0d1b2a]'>
                            More Than Just a Place to Stay
                        </h2>
                        <p className='text-sm sm:text-base lg:text-lg xl:text-xl text-[#0d1b2a] max-w-3xl mx-auto'>
                            We create an ecosystem where academic excellence meets personal growth
                        </p>
                    </div>

                    <div className='bg-[#0d1b2a] p-6 sm:p-8 lg:p-12 xl:p-16 rounded-lg'>
                        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8'>
                            {/* Feature Card 1 */}
                            <div className='bg-[#f0ebd8] p-3 sm:p-4 rounded-lg'>
                                <div className='border-2 border-[#0d1b2a] h-full flex flex-col rounded-lg overflow-hidden'>
                                    <div className='h-20 sm:h-24 bg-[#0d1b2a] rounded-t-lg flex items-center justify-center'>
                                        <div className='w-12 h-12 sm:w-14 sm:h-14 bg-[#f0ebd8] rounded-full flex items-center justify-center'>
                                            <svg className='w-6 h-6 sm:w-7 sm:h-7' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#0d1b2a">
                                                <path d="M8 2V22H4V18H2V16H4V13H2V11H4V8H2V6H4V2H8ZM20.0049 2C21.1068 2 22 2.89821 22 3.9908V20.0092C22 21.1087 21.1074 22 20.0049 22H10V2H20.0049Z"></path>
                                            </svg>
                                        </div>
                                    </div>
                                    <div className='p-4 sm:p-5 lg:p-6 flex flex-col items-center text-center space-y-2 sm:space-y-3'>
                                        <h3 className='text-lg sm:text-xl font-bold text-[#0d1b2a]'>Study-Focused Environment</h3>
                                        <p className='text-xs sm:text-sm text-[#0d1b2a]'>
                                            Silent hours, dedicated study halls, and peer mentoring systems designed for academic excellence.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Feature Card 2 */}
                            <div className='bg-[#f0ebd8] p-3 sm:p-4 rounded-lg'>
                                <div className='border-2 border-[#0d1b2a] h-full flex flex-col rounded-lg overflow-hidden'>
                                    <div className='h-20 sm:h-24 bg-[#0d1b2a] rounded-t-lg flex items-center justify-center'>
                                        <div className='w-12 h-12 sm:w-14 sm:h-14 bg-[#f0ebd8] rounded-full flex items-center justify-center'>
                                            <svg className='w-6 h-6 sm:w-7 sm:h-7' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#0d1b2a">
                                                <path d="M12.001 4.52853C14.35 2.42 17.98 2.49 20.2426 4.75736C22.5053 7.02472 22.583 10.637 20.4786 12.993L11.9999 21.485L3.52138 12.993C1.41705 10.637 1.49571 7.01901 3.75736 4.75736C6.02157 2.49315 9.64519 2.41687 12.001 4.52853Z"></path>
                                            </svg>
                                        </div>
                                    </div>
                                    <div className='p-4 sm:p-5 lg:p-6 flex flex-col items-center text-center space-y-2 sm:space-y-3'>
                                        <h3 className='text-lg sm:text-xl font-bold text-[#0d1b2a]'>Holistic Development</h3>
                                        <p className='text-xs sm:text-sm text-[#0d1b2a]'>
                                            Daily meditation, yoga sessions, and spiritual guidance following ancient gurukul traditions.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Feature Card 3 */}
                            <div className='bg-[#f0ebd8] p-3 sm:p-4 rounded-lg'>
                                <div className='border-2 border-[#0d1b2a] h-full flex flex-col rounded-lg overflow-hidden'>
                                    <div className='h-20 sm:h-24 bg-[#0d1b2a] rounded-t-lg flex items-center justify-center'>
                                        <div className='w-12 h-12 sm:w-14 sm:h-14 bg-[#f0ebd8] rounded-full flex items-center justify-center'>
                                            <svg className='w-6 h-6 sm:w-7 sm:h-7' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#0d1b2a">
                                                <path d="M12 10C14.2091 10 16 8.20914 16 6 16 3.79086 14.2091 2 12 2 9.79086 2 8 3.79086 8 6 8 8.20914 9.79086 10 12 10ZM5.5 13C6.88071 13 8 11.8807 8 10.5 8 9.11929 6.88071 8 5.5 8 4.11929 8 3 9.11929 3 10.5 3 11.8807 4.11929 13 5.5 13ZM21 10.5C21 11.8807 19.8807 13 18.5 13 17.1193 13 16 11.8807 16 10.5 16 9.11929 17.1193 8 18.5 8 19.8807 8 21 9.11929 21 10.5ZM12 11C14.7614 11 17 13.2386 17 16V22H7V16C7 13.2386 9.23858 11 12 11ZM5 15.9999C5 15.307 5.10067 14.6376 5.28818 14.0056L5.11864 14.0204C3.36503 14.2104 2 15.6958 2 17.4999V21.9999H5V15.9999ZM22 21.9999V17.4999C22 15.6378 20.5459 14.1153 18.7118 14.0056 18.8993 14.6376 19 15.307 19 15.9999V21.9999H22Z"></path>
                                            </svg>
                                        </div>
                                    </div>
                                    <div className='p-4 sm:p-5 lg:p-6 flex flex-col items-center text-center space-y-2 sm:space-y-3'>
                                        <h3 className='text-lg sm:text-xl font-bold text-[#0d1b2a]'>Community Living</h3>
                                        <p className='text-xs sm:text-sm text-[#0d1b2a]'>
                                            Connect with like-minded students preparing for JEE, NEET, CA, and other competitive exams.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Feature Card 4 */}
                            <div className='bg-[#f0ebd8] p-3 sm:p-4 rounded-lg'>
                                <div className='border-2 border-[#0d1b2a] h-full flex flex-col rounded-lg overflow-hidden'>
                                    <div className='h-20 sm:h-24 bg-[#0d1b2a] rounded-t-lg flex items-center justify-center'>
                                        <div className='w-12 h-12 sm:w-14 sm:h-14 bg-[#f0ebd8] rounded-full flex items-center justify-center'>
                                            <svg className='w-6 h-6 sm:w-7 sm:h-7' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#0d1b2a">
                                                <path d="M3.78307 2.82598L12 1L20.2169 2.82598C20.6745 2.92766 21 3.33347 21 3.80217V13.7889C21 15.795 19.9974 17.6684 18.3282 18.7812L12 23L5.6718 18.7812C4.00261 17.6684 3 15.795 3 13.7889V3.80217C3 3.33347 3.32553 2.92766 3.78307 2.82598Z"></path>
                                            </svg>
                                        </div>
                                    </div>
                                    <div className='p-4 sm:p-5 lg:p-6 flex flex-col items-center text-center space-y-2 sm:space-y-3'>
                                        <h3 className='text-lg sm:text-xl font-bold text-[#0d1b2a]'>Safe & Secure</h3>
                                        <p className='text-xs sm:text-sm text-[#0d1b2a]'>
                                            24/7 security, CCTV monitoring, and a caring environment that feels like home.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Popular Destinations Section */}
            <section className='w-full bg-[#0d1b2a] py-12 sm:py-16 lg:py-24'>
                <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
                    <div className='flex flex-col lg:flex-row gap-8 lg:gap-12 items-center'>
                        <div className='w-full lg:w-1/2 space-y-4 sm:space-y-6 text-center lg:text-left'>
                            <div className='inline-block px-4 py-2 bg-[#f0ebd8] text-[#0d1b2a] rounded-full text-xs sm:text-sm font-medium'>
                                Featured Hostels
                            </div>
                            <h2 className='text-2xl sm:text-3xl lg:text-4xl font-bold text-[#f0ebd8]'>Popular Destinations</h2>
                            <p className='text-sm sm:text-base lg:text-lg text-[#f0ebd8]'>
                                Discover our most loved hostels across India, each designed to nurture your academic journey.
                            </p>
                            <button className='px-6 sm:px-8 py-3 sm:py-4 bg-[#f0ebd8] text-[#0d1b2a] rounded-full text-sm sm:text-base font-medium hover:bg-opacity-90 transition-all'>
                                View All Hostels
                            </button>
                        </div>
                        <div className='w-full lg:w-1/2 flex items-center justify-center gap-3 sm:gap-4 h-64 sm:h-80 lg:h-96'>
                            <div className='w-20 sm:w-30 overflow-hidden lg:w-38 h-48 sm:h-64 lg:h-80 bg-[#f0ebd8] rounded-t-full'>
                                <img src={img1} alt="" className='h-full w-full object-cover object-center' />
                            </div>
                            <div className='w-20 overflow-hidden sm:w-30 lg:w-38 h-56 sm:h-72 lg:h-full bg-[#f0ebd8] rounded-t-full'>
                                <img src={img2} alt="" className='h-full w-full object-cover object-center' />
                            </div>
                            <div className='w-20 overflow-hidden sm:w-30 lg:w-38 h-48 sm:h-64 lg:h-80 bg-[#f0ebd8] rounded-t-full'>
                                <img src={img3} alt="" className='h-full w-full object-cover object-center' />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className='w-full bg-[#000814] py-12 sm:py-16 lg:py-24'>
                <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
                    <div className='text-center mb-12 sm:mb-16 lg:mb-20 space-y-3 sm:space-y-4'>
                        <div className='inline-block px-4 py-2 bg-[#f0ebd8] text-[#0d1b2a] rounded-full text-xs sm:text-sm font-medium'>
                            Why Choose Us
                        </div>
                        <h2 className='text-2xl sm:text-3xl lg:text-4xl font-bold text-[#f0ebd8]'>Your Success is Our Priority</h2>
                        <p className='text-sm sm:text-base lg:text-lg text-[#f0ebd8] max-w-3xl mx-auto'>
                            We've designed every aspect of our hostels to support your academic journey and personal growth.
                        </p>
                    </div>

                    <div className='space-y-6 sm:space-y-8 lg:space-y-12'>
                        {/* Feature 1 - LEFT */}
                        <div className='w-full lg:w-3/5 bg-[#f0ebd8] p-3 sm:p-4 rounded-lg lg:rounded-r-full'>
                            <div className='border-2 border-[#0d1b2a] rounded-lg lg:rounded-r-full overflow-hidden'>
                                <div className='flex flex-col sm:flex-row items-stretch'>
                                    <div className='w-full sm:w-3/5 p-6 sm:p-8 text-center sm:text-left space-y-3'>
                                        <h3 className='text-xl sm:text-2xl font-bold text-[#0d1b2a]'>Proven Study Methods</h3>
                                        <p className='text-sm sm:text-base text-[#0d1b2a]'>
                                            Time-tested techniques combining traditional gurukul wisdom with modern learning methodologies for optimal results.
                                        </p>
                                    </div>
                                    <div className='w-full sm:w-2/5 bg-[#0d1b2a] flex items-center justify-center py-8 sm:py-0 lg:rounded-r-full'>
                                        <div className='w-14 h-14 sm:w-16 sm:h-16 bg-[#f0ebd8] rounded-full flex items-center justify-center'>
                                            <svg className='w-7 h-7 sm:w-8 sm:h-8' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#0d1b2a">
                                                <path d="M11.602 13.7599L13.014 15.1719L21.4795 6.7063L22.8938 8.12051L13.014 18.0003L6.65 11.6363L8.06421 10.2221L10.189 12.3469L11.6025 13.7594L11.602 13.7599ZM11.6037 10.9322L16.5563 5.97949L17.9666 7.38977L13.014 12.3424L11.6037 10.9322ZM8.77698 16.5873L7.36396 18.0003L1 11.6363L2.41421 10.2221L3.82723 11.6352L3.82604 11.6363L8.77698 16.5873Z"></path>
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Feature 2 - RIGHT */}
                        <div className='w-full lg:w-3/5 bg-[#f0ebd8] p-3 sm:p-4 rounded-lg lg:rounded-l-full ml-auto'>
                            <div className='border-2 border-[#0d1b2a] rounded-lg lg:rounded-l-full overflow-hidden'>
                                <div className='flex flex-col-reverse sm:flex-row items-stretch'>
                                    <div className='w-full sm:w-2/5 bg-[#0d1b2a] flex items-center justify-center py-8 sm:py-0 lg:rounded-l-full'>
                                        <div className='w-14 h-14 sm:w-16 sm:h-16 bg-[#f0ebd8] rounded-full flex items-center justify-center'>
                                            <svg className='w-7 h-7 sm:w-8 sm:h-8' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#0d1b2a">
                                                <path d="M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM13 12V7H11V14H17V12H13Z"></path>
                                            </svg>
                                        </div>
                                    </div>
                                    <div className='w-full sm:w-3/5 p-6 sm:p-8 text-center sm:text-left space-y-3'>
                                        <h3 className='text-xl sm:text-2xl font-bold text-[#0d1b2a]'>Structured Daily Routine</h3>
                                        <p className='text-sm sm:text-base text-[#0d1b2a]'>
                                            Carefully planned schedules that balance study time, meals, exercise, and rest for maximum productivity.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Feature 3 - LEFT */}
                        <div className='w-full lg:w-3/5 bg-[#f0ebd8] p-3 sm:p-4 rounded-lg lg:rounded-r-full'>
                            <div className='border-2 border-[#0d1b2a] rounded-lg lg:rounded-r-full overflow-hidden'>
                                <div className='flex flex-col sm:flex-row items-stretch'>
                                    <div className='w-full sm:w-3/5 p-6 sm:p-8 text-center sm:text-left space-y-3'>
                                        <h3 className='text-xl sm:text-2xl font-bold text-[#0d1b2a]'>Expert Guidance</h3>
                                        <p className='text-sm sm:text-base text-[#0d1b2a]'>
                                            Access to experienced mentors and subject experts who understand the challenges of competitive exams.
                                        </p>
                                    </div>
                                    <div className='w-full sm:w-2/5 bg-[#0d1b2a] flex items-center justify-center py-8 sm:py-0 lg:rounded-r-full'>
                                        <div className='w-14 h-14 sm:w-16 sm:h-16 bg-[#f0ebd8] rounded-full flex items-center justify-center'>
                                            <svg className='w-7 h-7 sm:w-8 sm:h-8' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#0d1b2a">
                                                <path d="M12 7.00002C16.4183 7.00002 20 10.5817 20 15C20 19.4183 16.4183 23 12 23C7.58172 23 4 19.4183 4 15C4 10.5817 7.58172 7.00002 12 7.00002ZM12 10.5L10.6775 13.1797L7.72025 13.6094L9.86012 15.6953L9.35497 18.6406L12 17.25L14.645 18.6406L14.1399 15.6953L16.2798 13.6094L13.3225 13.1797L12 10.5ZM13 1.99902L18 2.00002V5.00002L16.6366 6.13758C15.5305 5.55773 14.3025 5.17887 13.0011 5.04951L13 1.99902ZM11 1.99902L10.9997 5.04943C9.6984 5.17866 8.47046 5.55738 7.36441 6.13706L6 5.00002V2.00002L11 1.99902Z"></path>
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Feature 4 - RIGHT */}
                        <div className='w-full lg:w-3/5 bg-[#f0ebd8] p-3 sm:p-4 rounded-lg lg:rounded-l-full ml-auto'>
                            <div className='border-2 border-[#0d1b2a] rounded-lg lg:rounded-l-full overflow-hidden'>
                                <div className='flex flex-col-reverse sm:flex-row items-stretch'>
                                    <div className='w-full sm:w-2/5 bg-[#0d1b2a] flex items-center justify-center py-8 sm:py-0 lg:rounded-l-full'>
                                        <div className='w-14 h-14 sm:w-16 sm:h-16 bg-[#f0ebd8] rounded-full flex items-center justify-center'>
                                            <svg className='w-7 h-7 sm:w-8 sm:h-8' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#0d1b2a">
                                                <path d="M4 12H7C8.10457 12 9 12.8954 9 14V19C9 20.1046 8.10457 21 7 21H4C2.89543 21 2 20.1046 2 19V12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12V19C22 20.1046 21.1046 21 20 21H17C15.8954 21 15 20.1046 15 19V14C15 12.8954 15.8954 12 17 12H20C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12Z"></path>
                                            </svg>
                                        </div>
                                    </div>
                                    <div className='w-full sm:w-3/5 p-6 sm:p-8 text-center sm:text-left space-y-3'>
                                        <h3 className='text-xl sm:text-2xl font-bold text-[#0d1b2a]'>24/7 Support System</h3>
                                        <p className='text-sm sm:text-base text-[#0d1b2a]'>
                                            Round-the-clock assistance for academic doubts, personal concerns, and any challenges you might face.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Home Feel Section */}
            <section className='w-full bg-[#f0ebd8]'>
                <div className='container mx-auto flex flex-col-reverse lg:flex-row min-h-[400px]'>
                    <div className='w-full lg:w-2/3 flex items-center justify-center p-6 sm:p-8 lg:p-12'>
                        <div className='max-w-xl text-center space-y-4 sm:space-y-6'>
                            <h2 className='text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0d1b2a]'>
                                A Place That Feels Like Home
                            </h2>
                            <p className='text-sm sm:text-base lg:text-lg text-[#0d1b2a]'>
                                Living away from home can be challenging, but comfort shouldn't be. We offer a safe, supportive environment where you can focus and grow.
                            </p>
                        </div>
                    </div>
                    <div className='w-full lg:w-1/3 h-64 sm:h-80 lg:h-120 overflow-hidden lg:rounded-tl-[200px]'>
                        <div className='w-full h-full bg-gradient-to-br from-amber-200 to-amber-300'>
                            <img src={img4} alt="" className='h-full w-full object-cover object-center' />
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className='w-full bg-[#0d1b2a] py-12 sm:py-16 lg:py-24'>
                <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
                    <div className='grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8'>
                        {[
                            {icon: <path d="M12 19H14V6.00003L20.3939 8.74028C20.7616 8.89786 21 9.2594 21 9.65943V19H23V21H1V19H3V5.6499C3 5.25472 3.23273 4.89659 3.59386 4.73609L11.2969 1.31251C11.5493 1.20035 11.8448 1.314 11.9569 1.56634C11.9853 1.63027 12 1.69945 12 1.76941V19Z"></path>, number: "10+", label: "Hostel Locations"},
                            {icon: <path d="M2 22C2 17.5817 5.58172 14 10 14C14.4183 14 18 17.5817 18 22H2ZM10 13C6.685 13 4 10.315 4 7C4 3.685 6.685 1 10 1C13.315 1 16 3.685 16 7C16 10.315 13.315 13 10 13ZM17.3628 15.2332C20.4482 16.0217 22.7679 18.7235 22.9836 22H20C20 19.3902 19.0002 17.0139 17.3628 15.2332ZM15.3401 12.9569C16.9728 11.4922 18 9.36607 18 7C18 5.58266 17.6314 4.25141 16.9849 3.09687C19.2753 3.55397 21 5.57465 21 8C21 10.7625 18.7625 13 16 13C15.7763 13 15.556 12.9853 15.3401 12.9569Z"></path>, number: "50+", label: "Students Trust Us"},
                            {icon: <path d="M22 11V20H20V17H4V20H2V4H4V14H12V7H18C20.2091 7 22 8.79086 22 11ZM8 13C6.34315 13 5 11.6569 5 10C5 8.34315 6.34315 7 8 7C9.65685 7 11 8.34315 11 10C11 11.6569 9.65685 13 8 13Z"></path>, number: "100+", label: "Beds Available"},
                            {icon: <path d="M12.0006 18.26L4.94715 22.2082L6.52248 14.2799L0.587891 8.7918L8.61493 7.84006L12.0006 0.5L15.3862 7.84006L23.4132 8.7918L17.4787 14.2799L19.054 22.2082L12.0006 18.26Z"></path>, number: "4.5+", label: "Ratings"}
                        ].map((stat, index) => (
                            <div key={index} className='bg-[#f0ebd8] p-3 sm:p-4 rounded-t-full'>
                                <div className='border-2 border-[#0d1b2a] rounded-t-full overflow-hidden'>
                                    <div className='h-32 sm:h-40 bg-[#0d1b2a] rounded-t-full flex items-center justify-center'>
                                        <div className='w-12 h-12 sm:w-14 sm:h-14 bg-[#f0ebd8] rounded-full flex items-center justify-center'>
                                            <svg className='w-6 h-6 sm:w-7 sm:h-7' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#0d1b2a">
                                                {stat.icon}
                                            </svg>
                                        </div>
                                    </div>
                                    <div className='py-6 sm:py-8 px-4 text-center space-y-2'>
                                        <h3 className='text-3xl sm:text-4xl font-bold text-[#0d1b2a]'>{stat.number}</h3>
                                        <p className='text-sm sm:text-base text-[#0d1b2a]'>{stat.label}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className='w-full bg-[#f0ebd8] py-16 sm:py-20 lg:py-32'>
                <div className='container mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 sm:space-y-8'>
                    <h2 className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#0d1b2a] max-w-4xl mx-auto leading-tight'>
                        Ready to Begin Your Success Journey?
                    </h2>
                    <p className='text-sm sm:text-base lg:text-lg xl:text-xl text-[#0d1b2a] max-w-2xl mx-auto'>
                        Join thousands of students who have made Gurukul House their stepping stone to success.
                    </p>
                    <button className='px-8 sm:px-10 lg:px-12 py-3 sm:py-4 bg-[#0d1b2a] text-[#f0ebd8] rounded-full text-sm sm:text-base lg:text-lg font-medium hover:bg-opacity-90 transition-all'>
                        Find Your Hostel
                    </button>
                </div>
            </section>

            {/* FAQ Section */}
            <section className='w-full bg-[#0d1b2a] py-12 sm:py-16 lg:py-24'>
                <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
                    <div className='text-center mb-8 sm:mb-12 space-y-3 sm:space-y-4'>
                        <div className='inline-block px-4 py-2 bg-[#f0ebd8] text-[#0d1b2a] rounded-full text-xs sm:text-sm font-medium'>
                            FAQs
                        </div>
                        <h2 className='text-2xl sm:text-3xl lg:text-4xl font-bold text-[#f0ebd8]'>Frequently Asked Questions</h2>
                        <p className='text-sm sm:text-base lg:text-lg text-[#f0ebd8]'>
                            Everything you need to know about Gurukul House
                        </p>
                    </div>

                    <div className="max-w-3xl mx-auto space-y-3 sm:space-y-4">
                        {faqData.map((faq) =>
                        {
                            const isOpen=openFaq===faq.id;

                            return (
                                <div
                                    key={faq.id}
                                    className="bg-[#f0ebd8] rounded-lg overflow-hidden transition-all"
                                >
                                    {/* QUESTION ROW */}
                                    <button
                                        onClick={() => toggleFaq(faq.id)}
                                        className="w-full flex items-center justify-between p-4 sm:p-5 lg:p-6 text-left"
                                    >
                                        <h3 className="text-sm sm:text-base lg:text-lg text-[#0d1b2a] font-medium pr-4">
                                            {faq.question}
                                        </h3>

                                        <div
                                            className={`w-8 h-8 sm:w-9 sm:h-9 bg-[#0d1b2a] rounded-full flex items-center justify-center transition-transform duration-300 ${isOpen? "rotate-180":""
                                                }`}
                                        >
                                            <svg
                                                className="w-5 h-5 sm:w-6 sm:h-6"
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 24 24"
                                                fill="#f0ebd8"
                                            >
                                                <path d="M11.9999 13.1714L16.9497 8.22168L18.3639 9.63589L11.9999 15.9999L5.63599 9.63589L7.0502 8.22168L11.9999 13.1714Z" />
                                            </svg>
                                        </div>
                                    </button>

                                    {/* ANSWER (HIDDEN BY DEFAULT) */}
                                    <div
                                        className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen? "max-h-40 opacity-100":"max-h-0 opacity-0"
                                            }`}
                                    >
                                        <div className="px-4 sm:px-5 lg:px-6 pb-5">
                                            <p className="text-sm sm:text-base text-[#0d1b2a] opacity-80 leading-relaxed">
                                                {faq.answer}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>


                </div>
            </section>
        </main>
    );
}

export {Home};