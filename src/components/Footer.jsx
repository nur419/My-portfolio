import { Github, Linkedin, Twitter, Mail, Heart } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: FaGithub, href: "https://github.com/nur419", label: "GitHub" },
    {
      icon: FaLinkedin,
      href: "https://www.linkedin.com/in/nurnobisarker/?originalSubdomain=bd",
      label: "LinkedIn",
    },
    {
      icon: FaTwitter,
      href: "https://x.com/NURNOBISARKER71",
      label: "Twitter",
    },
    { icon: IoMdMail, href: "mailto:contact@example.com", label: "Email" },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-gradient-to-br from-surface to-surface-elevated border-t border-border">
      <div className="max-w-7xl text-white mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Logo & Tagline */}
          <div className="text-center md:text-left">
            <button
              onClick={scrollToTop}
              className="text-2xl font-bold bg-gradient-to-r from-primary to-accent-purple bg-clip-text text-transparent hover:scale-105 transition-transform duration-300"
            >
              NUR Developer
            </button>
            <p className="text-text-muted text-sm mt-2">
              Full Stack Developer & Digital Creator
            </p>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="p-2 rounded-full hover:bg-surface-elevated hover:scale-110 transition-all duration-300 group"
              >
                <social.icon className="h-5 w-5 text-emerald-300 text-text-muted group-hover:text-primary transition-colors" />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="text-text-muted text-sm flex items-center justify-center md:justify-end">
              © {currentYear} Made with
              <Heart className="h-4 w-4 mx-1 text-red-500 animate-pulse" />
              by John Developer
            </p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-text-muted text-xs">
            Built with React, TypeScript, and Tailwind CSS. Hosted on Lovable.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
