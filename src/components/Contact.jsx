import { useState } from "react";
import { Mail, Phone, MessageCircle, MapPin, Send } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "sorkarnurnobi382@gmail.com",
      href: "mailto:sorkarnurnobi382@gmail.com",
      color: "from-primary to-cyan-400",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+8801810348925",
      href: "tel:+01810348925",
      color: "from-purple-500 to-primary",
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "+8801810348925",
      href: "https://wa.me/01810348925",
      color: "from-green-500 to-cyan-400",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Dhaka, Bangladesh",
      href: "#",
      color: "from-cyan-400 to-purple-500",
    },
  ];

  return (
    <section id="contact" className="py-20 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
              Get In Touch
            </span>
          </h2>
          <p className="text-xl text-white max-w-3xl mx-auto">
            Let's discuss your next project or just say hello
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8" data-aos="zoom-in-right">
            <div>
              <h3 className="text-2xl text-white font-semibold mb-6 ">
                Contact Information
              </h3>
              <div className="grid sm:grid-cols-2 gap-6">
                {contactInfo.map((item, index) => (
                  <div
                    key={index}
                    className="card border border-[#392e4e ] shadow-md hover:scale-105 transition-all duration-300 cursor-pointer"
                    onClick={() =>
                      item.href !== "#" && window.open(item.href, "_blank")
                    }
                  >
                    <div className="card-body items-center text-center">
                      <div
                        className={`flex items-center justify-center w-12 h-12 bg-gradient-to-r ${item.color} rounded-lg mb-4`}
                      >
                        <item.icon className="h-6 w-6 text-white" />
                      </div>
                      <h4 className="text-sm text-white font-semibold ">
                        {item.label}
                      </h4>
                      <p className="text-gray-500 text-sm">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Why Work With Me */}
            <div className="card bg-gradient-to-br from-primary/5 to-purple-500/5 shadow-md">
              <div className="card-body ">
                <h4 className="text-lg text-white font-semibold mb-3 ">
                  Why Work With Me?
                </h4>
                <ul className="space-y-2 text-white text-sm">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-gradient-to-r from-primary to-purple-500 rounded-full mr-3"></span>
                    Fast response time (within 24 hours)
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full mr-3"></span>
                    Collaborative approach
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-green-500 rounded-full mr-3"></span>
                    Commitment to quality and deadlines
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-gradient-to-r from-green-500 to-primary rounded-full mr-3"></span>
                    Ongoing support and maintenance
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div
            className="card border border-[#392e4e] shadow-lg"
            data-aos="zoom-in-up"
          >
            <div className="card-body">
              <h3 className="text-2xl font-semibold text-center bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent mb-6">
                Send Message
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="input input-bordered w-full"
                  required
                />
                <input
                  name="email"
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="input input-bordered w-full"
                  required
                />
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows={6}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="textarea textarea-bordered w-full"
                  required
                ></textarea>
                <button
                  type="submit"
                  className="btn btn-primary w-full flex items-center justify-center gap-2"
                >
                  <Send className="h-5 w-5" /> Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
