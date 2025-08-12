import React, { useState } from "react";
import VisibilityIcon from "@mui/icons-material/Visibility";
import GitHubIcon from "@mui/icons-material/GitHub";
import LaunchIcon from "@mui/icons-material/Launch";
import { useNavigate } from "react-router";


const Projects = () => {
  const navigate = useNavigate();
    
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description:
        "A full-featured e-commerce platform with user authentication, payment integration, and admin dashboard.",
      image: "https://i.ibb.co/DHbmqYNf/Screenshot-2025-08-11-025239.png",
      technologies: ["React", "Node.js", "MongoDB", "Stripe","typescript"],
      liveUrl: "https://elaborate-praline-2412e6.netlify.app/",
      githubUrl: "https://github.com/nur419",
      featured: true,
    },
    {
      id: 2,
      title: "Task Management App",
      description:
        "A collaborative task management application with real-time updates and team collaboration features.",
      image: "https://i.ibb.co/PvDPtQZw/Screenshot-2025-08-11-040836.png",
      technologies: ["Next.js", "TypeScript", "PostgreSQL", "Socket.io"],
      liveUrl: "https://zesty-blancmange-7c106e.netlify.app/",
      githubUrl: "https://github.com/nur419",
      featured: true,
    },
    {
      id: 3,
      title: "Weather Dashboard",
      description:
        "A responsive weather dashboard with location-based forecasts and interactive charts.",
         image: "https://i.ibb.co/rK96PGLh/Screenshot-2025-08-11-041526.png",
     technologies: ["React", "Chart.js", "OpenWeather API", "Tailwind"],
      liveUrl: "https://nur419.github.io/assingment-03-web/",
      githubUrl: "https://github.com/nur419",
      featured: false,
    },  
    {
      id: 4,
      title: "Social Media App",
      description:
        "A social media platform with real-time messaging, image sharing, and user profiles.",
       image: "https://i.ibb.co/WW91VC56/Screenshot-2025-08-11-041221.png",
      technologies: ["React Native", "Firebase", "Node.js", "Express"],
      liveUrl: "https://nur419.github.io/mobile-bank-app/",
       githubUrl: "https://github.com/nur419",
      featured: false,
    },
  ];

  const [showAll, setShowAll] = useState(false);
  const displayedProjects = showAll ? projects : projects.slice(0, 3);

  const handleViewDetails = (projectId) => {
    navigate(`/project/${projectId}`);
  };

  return (
    <section id="projects" className="py-20 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center mb-16" data-aos="zoom-out-right">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Featured Projects
            </span>  
          </h2>
          <p className="text-xl text-gray-500 max-w-3xl mx-auto">
            A showcase of my recent work and technical capabilities
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12" data-aos ="fade-up">
          {displayedProjects.map((project) => (
            <div
              key={project.id}
              className="card border border-gray-600 text-white shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 relative"
            >
              {project.featured && (
                <div className="absolute top-4 right-4">
                  <span className="badge badge-primary text-white" >Featured</span>
                </div>
              )}

              {/* Project Icon */}
              {/* <div className="text-6xl text-center pt-6">{project.image}</div> */}
                <div>
                  <img src={project.image} alt="web" />
                </div>
              <div className="card-body">
                <h3 className="card-title text-lg text-center">{project.title}</h3>
                <p className="text-sm text-gray-500">{project.description}</p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mt-3">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="badge badge-outline text-xs hover:badge-primary hover:text-emerald-300 transition-colors duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="card-actions justify-center mt-4">
                  <button
                    onClick={() => handleViewDetails(project.id)}
                    className="btn btn-primary btn-sm gap-2"
                  >
                    <VisibilityIcon fontSize="small" /> Details
                  </button>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                  >
                    <LaunchIcon fontSize="small" />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                  >
                    <GitHubIcon fontSize="small" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        {!showAll && projects.length > 3 && (
          <div className="text-center">
            <button
              onClick={() => setShowAll(true)}
              className="btn btn-outline btn-lg text-white hover:text-emerald-300 hover:scale-105 transition-transform"
            >
              View All Projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
