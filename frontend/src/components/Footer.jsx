import React from "react";
import { Link } from "react-router-dom";
import { Building2, Facebook, Twitter, Instagram, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-5 gap-8">
        <div className="col-span-2">
          <Link to="/" className="flex items-center gap-2 mb-3">
            <div className="w-9 h-9 rounded-lg bg-[#006AFF] flex items-center justify-center">
              <Building2 className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-xl font-bold">residin<span className="text-[#006AFF]">.in</span></span>
          </Link>
          <p className="text-sm text-gray-600 max-w-sm">India&rsquo;s next-generation real estate platform. Browse listings, watch property reels and take immersive 360° virtual tours.</p>
          <div className="flex gap-3 mt-4">
            {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center hover:bg-[#006AFF] hover:text-white hover:border-[#006AFF] zbtn">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <div className="font-semibold text-gray-900 mb-3">Buy</div>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link to="/search?listingType=sale&city=Mumbai" className="hover:text-[#006AFF]">Mumbai</Link></li>
            <li><Link to="/search?listingType=sale&city=Bangalore" className="hover:text-[#006AFF]">Bangalore</Link></li>
            <li><Link to="/search?listingType=sale&city=Delhi" className="hover:text-[#006AFF]">Delhi</Link></li>
            <li><Link to="/search?listingType=sale&city=Gurgaon" className="hover:text-[#006AFF]">Gurgaon</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold text-gray-900 mb-3">Rent</div>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link to="/search?listingType=rent&city=Mumbai" className="hover:text-[#006AFF]">Mumbai</Link></li>
            <li><Link to="/search?listingType=rent&city=Bangalore" className="hover:text-[#006AFF]">Bangalore</Link></li>
            <li><Link to="/search?listingType=rent&city=Pune" className="hover:text-[#006AFF]">Pune</Link></li>
            <li><Link to="/search?listingType=rent&city=Hyderabad" className="hover:text-[#006AFF]">Hyderabad</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold text-gray-900 mb-3">Company</div>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>About residin</li>
            <li>Careers</li>
            <li>Contact</li>
            <li>Advertise</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-200 py-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} residin.in — Made with love in India
      </div>
    </footer>
  );
}
