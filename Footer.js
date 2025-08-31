import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-700 py-10 px-6 md:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {/* Logo & Copyright */}
        <div>
          <img src="https://media-assets.swiggy.com/portal/testing/seo-home/Group.svg" alt="Swiggy Logo" className="h-10 mb-4" />
          <p className="text-sm">© 2023 Swiggy Limited</p>
        </div>

        
        <div>
          <h3 className="font-semibold mb-2">Company</h3>
          <ul className="space-y-1 text-sm">
            <li>About Us</li>
            <li>Swiggy Corporate</li>
            <li>Careers</li>
            <li>Team</li>
            <li>Swiggy One</li>
            <li>Swiggy Instamart</li>
            <li>Swiggy Genie</li>
            <li>Minis</li>
            <li>Pynq</li>
          </ul>
        </div>

        {/* Contact & Legal */}
        <div>
          <h3 className="font-semibold mb-2">Contact Us</h3>
          <ul className="space-y-1 text-sm mb-4">
            <li>Help & Support</li>
            <li>Partner With Us</li>
            <li>Ride With Us</li>
          </ul>
          <h3 className="font-semibold mb-2">Legal</h3>
          <ul className="space-y-1 text-sm">
            <li>Terms & Conditions</li>
            <li>Cookie Policy</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        {/* Life & Social */}
        <div>
          <h3 className="font-semibold mb-2">Life at Swiggy</h3>
          <ul className="space-y-1 text-sm mb-4">
            <li>Explore With Swiggy</li>
            <li>Swiggy News</li>
            <li>Swiggy Blogs</li>
          </ul>
          <h3 className="font-semibold mb-2">Available in</h3>
          <ul className="space-y-1 text-sm">
            <li>Bangalore</li>
            <li>Gurgaon</li>
            <li>Hyderabad</li>
            <li>Delhi</li>
            <li>Mumbai</li>
            <li>Pune</li>
            <li>
              <select className="mt-2 border rounded px-2 py-1 text-sm">
                <option>+ 685 cities</option>
              </select>
            </li>
          </ul>
        </div>
      </div>

     
      <div className="mt-10 flex justify-center space-x-6">
        <a href="#" aria-label="Instagram">
          <img src="https://media-assets.swiggy.com/portal/testing/seo-home/icon-instagram.svg" alt="" className="h-6" />
        </a>
        <a href="#" aria-label="Facebook">
          <img src="https://media-assets.swiggy.com/portal/testing/seo-home/icon-facebook.svg" alt="Facebook" className="h-6" />
        </a>
        <a href="#" aria-label="Twitter">
          <img src="https://media-assets.swiggy.com/portal/testing/seo-home/Twitter.svg" alt="Twitter" className="h-6" />
        </a>
        <a href="#" aria-label="LinkedIn">
          <img src="https://media-assets.swiggy.com/portal/testing/seo-home/Linkedin.svg" alt="LinkedIn" className="h-6" />
        </a>
      </div>
    </footer>
  );
};

