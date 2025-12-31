import {Link} from "react-router-dom";
const Footer=() =>
{
    return (
        <footer className="bg-[#0d1b2a] text-[#f0ebd8] relative overflow-hidden">

            {/* 🔵 FULL WIDTH SEMI-CIRCLES */}
            <div className="w-full overflow-hidden">
                <div
                    className="
      grid 
      grid-flow-col 
      auto-cols-fr
      w-full
    "
                >
                    {Array.from({length: 14}).map((_, i) => (
                        <div
                            key={i}
                            className="
          aspect-square
          bg-[#f0ebd8]
          rounded-b-full
        "
                        />
                    ))}
                </div>
            </div>


            {/* FOOTER CONTENT */}
            <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-10">

                {/* BRAND */}
                <div>
                    <h2 className="text-2xl font-bold mb-3">Gurukul House</h2>
                    <p className="text-sm opacity-80 leading-relaxed">
                        A disciplined, comfortable, and study-friendly hostel environment
                        built to support student success.
                    </p>
                </div>

                {/* QUICK LINKS */}
                <div>
                    <h3 className="text-lg font-semibold mb-4">Quick Links</h3>

                    <ul className="space-y-2 text-sm opacity-90">
                        <li>
                            <Link to="/" className="hover:underline cursor-pointer">
                                Home
                            </Link>
                        </li>

                        <li>
                            <Link to="/hostels" className="hover:underline cursor-pointer">
                                Hostels
                            </Link>
                        </li>

                        <li>
                            <Link to="/contact" className="hover:underline cursor-pointer">
                                Contact
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* CONTACT */}
                <div>
                    <h3 className="text-lg font-semibold mb-4">Contact</h3>
                    <ul className="space-y-2 text-sm opacity-90">
                        <li> Indore, Madhya Pradesh</li>
                        <li> +91 9770161852</li>
                        <li> gurukulhouse@gmail.com</li>
                    </ul>
                </div>

            </div>

            {/* BOTTOM BAR */}
            <div className="border-t border-[#f0ebd8]/30 text-center py-4 text-sm opacity-70">
                © {new Date().getFullYear()} Gurukul House. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
