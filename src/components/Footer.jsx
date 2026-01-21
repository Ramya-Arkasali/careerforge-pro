import React from "react";
import {
  FaLinkedinIn,
  FaTwitter,
  FaGithub,
  FaEnvelope
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-[#0A1220] to-[#070D18] text-gray-400">

      {/* TOP DIVIDER */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="px-6 md:px-16 py-16 grid gap-12 md:grid-cols-5">

        {/* BRAND */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-black font-bold">
              ⚡
            </div>
            <h3 className="text-white text-lg font-semibold">
              CareerForge Pro
            </h3>
          </div>

          <p className="text-sm max-w-sm">
            AI-powered resume optimization that helps you beat ATS systems
            and land your dream job.
          </p>

          {/* SOCIAL ICONS */}
          <div className="flex gap-4 mt-6">
            <IconWrap><FaLinkedinIn /></IconWrap>
            <IconWrap><FaTwitter /></IconWrap>
            <IconWrap><FaGithub /></IconWrap>
            <IconWrap><FaEnvelope /></IconWrap>
          </div>
        </div>

        {/* PRODUCT */}
        <div>
          <h4 className="text-white font-semibold mb-4">PRODUCT</h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-primary cursor-pointer">Features</li>
            <li className="hover:text-primary cursor-pointer">Pricing</li>
            <li className="hover:text-primary cursor-pointer">Resume Builder</li>
            <li className="hover:text-primary cursor-pointer">Templates</li>
          </ul>
        </div>

        {/* COMPANY */}
        <div>
          <h4 className="text-white font-semibold mb-4">COMPANY</h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-primary cursor-pointer">About Us</li>
            <li className="hover:text-primary cursor-pointer">Contact</li>
            <li className="hover:text-primary cursor-pointer">Careers</li>
            <li className="hover:text-primary cursor-pointer">Blog</li>
          </ul>
        </div>

        {/* LEGAL */}
        <div>
          <h4 className="text-white font-semibold mb-4">LEGAL</h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-primary cursor-pointer">Privacy Policy</li>
            <li className="hover:text-primary cursor-pointer">Terms of Service</li>
            <li className="hover:text-primary cursor-pointer">Cookie Policy</li>
            <li className="hover:text-primary cursor-pointer">GDPR</li>
          </ul>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-gray-800 px-6 md:px-16 py-6 flex flex-col md:flex-row justify-between text-sm">
        <p>© 2026 CareerForge Pro. All rights reserved.</p>

        <div className="flex gap-6 mt-3 md:mt-0">
          <span className="hover:text-primary cursor-pointer">System Status</span>
          <span className="hover:text-primary cursor-pointer">API Docs</span>
          <span className="hover:text-primary cursor-pointer">Support</span>
        </div>
      </div>
    </footer>
  );
};

/* ICON WRAPPER */
const IconWrap = ({ children }) => (
  <a
    href="#"
    className="w-10 h-10 flex items-center justify-center rounded-lg
    border border-gray-700 text-gray-400 text-lg
    hover:border-primary hover:text-primary
    hover:shadow-[0_0_15px_rgba(0,255,255,0.6)]
    transition"
  >
    {children}
  </a>
);

export default Footer;
