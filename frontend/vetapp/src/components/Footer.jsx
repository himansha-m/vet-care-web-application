import React from "react";
import { Link } from "react-router-dom";
import logo from "../images/logo.png";
import { SocialIcon } from 'react-social-icons';

function Footer() {
    return (
        <footer>
            <div className="flex justify-between bg-[#1C2B48] text-white p-8">
                <div className="flex flex-col items-center">
                    <img src={logo} alt="VetCare Logo" className="w-32 h-18" />
                    <p className="text-sm mt-4">All rights reserved @VetCare</p>
                </div>
                <div className="flex space-x-4">
                    <SocialIcon url="https://www.facebook.com/" target="_blank" fgColor="#fff" bgColor="#1C2B48" style={{ height: 35, width: 35 }} />
                    <SocialIcon url="https://www.instagram.com/" target="_blank" fgColor="#fff" bgColor="#1C2B48" style={{ height: 35, width: 35 }} />
                    <SocialIcon url="https://www.pinterest.com/" target="_blank" fgColor="#fff" bgColor="#1C2B48" style={{ height: 35, width: 35 }} />
                    <SocialIcon url="https://www.youtube.com/" target="_blank" fgColor="#fff" bgColor="#1C2B48" style={{ height: 35, width: 35 }} />
                </div>
            </div>
        </footer>
    );
}

export default Footer;
