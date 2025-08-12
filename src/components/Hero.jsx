import React from "react";
import DownloadIcon from "@mui/icons-material/Download";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";
import EmailIcon from "@mui/icons-material/Email";
import BlurText from "../TextMotion/BlurText";
import ProfileCard from "../Profile/ProfileCardComponent";
import MyImage from "../assets/nur.png";
import MyComponent from "../TypeWriter/Writer";

const Hero = () => {
  const handleResumeDownload = () => {
    console.log("Resume download clicked");
  };

  const socialLinks = [
    {
      icon: <GitHubIcon fontSize="medium" />,
      href: "https://github.com",
      label: "GitHub",
    },
    {
      icon: <LinkedInIcon fontSize="medium" />,
      href: "https://linkedin.com",
      label: "LinkedIn",
    },
    {
      icon: <TwitterIcon fontSize="medium" />,
      href: "https://twitter.com",
      label: "Twitter",
    },
    {
      icon: <EmailIcon fontSize="medium" />,
      href: "mailto:contact@example.com",
      label: "Email",
    },
  ];

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/10 rounded-full blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="  space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold">
                <span className=" text-white">
                  Hi, I'm
                  <MyComponent></MyComponent>
                </span>
              </h1>
              <h2 className="text-2xl md:text-3xl font-semibold text-gray-500">
                Full Stack Developer
              </h2>
              <p className="text-lg text-gray-400 max-w-xl mx-auto lg:mx-0">
                <BlurText
                  text=" Passionate about creating beautiful, functional web applications with modern technologies."
                  delay={150}
                  animateBy="words"
                  direction="top"
                  // onAnimationComplete={handleAnimationComplete}
                  className="text-2xl mb-8 text-white"
                />
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={handleResumeDownload}
                className="btn btn-primary gap-2"
              >
                <DownloadIcon />
                Download Resume
              </button>
              <button
                onClick={() =>
                  document
                    .getElementById("projects")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="btn btn-outline text-white hover:bg-emerald-300 gap-2"
              >
                View Projects
              </button>
            </div>

            {/* Social Links */}
            <div
              className="flex gap-4 justify-center lg:justify-start"
              data-aos="fade-up-right"
            >
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="btn btn-ghost text-white btn-circle hover:scale-110 hover:bg-emerald-400 transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Profile Image */}

          <div className="lg:ml-50">
            <ProfileCard
              name="NURNOBI SARKER"
              title="Web Developer"
              handle="javicodes"
              status="Online"
              contactText="Contact Me"
              avatarUrl={MyImage}
              showUserInfo={true}
              enableTilt={true}
              enableMobileTilt={false}
              onContactClick={() => console.log("Contact clicked")}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
