import React from "react";
import { Card, CardContent } from "@mui/material";
import { Code, Heart, Palette, Gamepad2 } from "lucide-react";
import CountUp from "../Counters/CountUp";

const About = () => {
  const highlights = [
    {
      icon: Code,
      title: "Programming Journey",
      description:
        "Started coding 5 years ago and fell in love with problem-solving through technology",
    },
    {
      icon: Heart,
      title: "Passion for Web",
      description:
        "Enjoy creating user-friendly interfaces and scalable backend systems",
    },
    {
      icon: Palette,
      title: "Creative Side",
      description: "Love digital art and UI/UX design in my spare time",
    },
    {
      icon: Gamepad2,
      title: "Hobbies",
      description: "Gaming enthusiast and weekend football player",
    },
  ];

  return (
    <section id="about" className="py-20 bg-base-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent" data-up="fade-up">
              About Me
            </span>
           
          </h2>
          <p className="text-xl text-gray-500 max-w-3xl mx-auto">
            Get to know the person behind the code
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Story Section */}
          <div className="space-y-6" data-aos="fade-up-left">
            <p className="text-gray-700 leading-relaxed" >
              My programming journey began during my university years when I
              discovered the magic of turning ideas into digital reality. What
              started as curiosity about how websites work quickly evolved into
              a deep passion for full-stack development.
            </p>
            <p className="text-gray-700 leading-relaxed">
              I specialize in creating modern web applications using React,
              Node.js, and cloud technologies. I love the challenge of solving
              complex problems and the satisfaction of seeing users interact
              with something I've built from scratch.
            </p>
            <p className="text-gray-700 leading-relaxed">
              When I'm not coding, you'll find me exploring digital art, playing
              football with friends, or diving into the latest indie games. I
              believe that diverse interests fuel creativity in programming.
            </p>
          </div>

          {/* Highlights Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-aos="zoom-out-right">
            {highlights.map((item, index) => (
              <Card
                key={index}
                className="bg-gradient-to-br from-base-100 to-base-200 border border-gray-200 hover:shadow-xl transition-all duration-300 hover:scale-105 group"
              >
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg mb-4 group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-sm">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Fun Facts */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { number: "50+", label: "Projects Completed" },
            { number: "3+", label: "Years Experience" },
            { number: "15+", label: "Technologies" },
            { number: "100%", label: "Client Satisfaction" },
          ].map((stat, index) => (
            <div key={index} className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                <CountUp
                  from={0}
                  to={stat.number}
                  separator=","
                  direction="up"
                  duration={1}
                  className="count-up-text"
                />
              </div>
              <div className="text-gray-500 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
