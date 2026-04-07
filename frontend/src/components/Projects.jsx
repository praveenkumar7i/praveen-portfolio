import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { Code, ExternalLink } from "lucide-react";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
        const res = await axios.get(`${apiUrl}/projects`);
        console.log("Projects API Response:", res.data);
        setProjects(res.data);
      } catch (error) {
        console.error("Failed to fetch projects. Error details:", error.response || error.message || error);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-between items-end mb-16"
        >
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <p className="text-gray-400 max-w-2xl">A selection of my recent works mapping technical complexity with practical use cases.</p>
          </div>
        </motion.div>

        {loading ? (
          <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div></div>
        ) : projects.length === 0 ? (
          <div className="text-center py-20 text-gray-400 glass rounded-3xl">No projects data available.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <motion.div
                key={project._id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative glass rounded-3xl overflow-hidden hover:border-purple-500/50 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:scale-[1.02] transition-all duration-300 cursor-pointer"
                onClick={() => {
                  const link = project.githubLink || project.liveLink;
                  if (link && link !== '#') window.open(link, '_blank');
                }}
                title={project.githubLink ? "View Code" : (project.liveLink ? "View Live Demo" : "View Project")}
              >
                {/* Image Placeholder area doing a subtle gradient */}
                <div className="h-48 w-full bg-[#111] relative overflow-hidden flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                   <img
                     src={`/projects/${project.title.split(' ')[0]}.png`}
                     alt={project.title}
                     className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100 z-10"
                     onError={(e) => {
                       e.target.style.display = 'none';
                     }}
                   />
                   <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-20 pointer-events-none"></div>
                   {/* Fallback Text */}
                   <div className="text-4xl opacity-20 font-bold tracking-widest uppercase z-0">{project.title.split(' ')[0]}</div>
                   <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#0a0a0a] to-transparent z-20 pointer-events-none"></div>
                </div>

                <div className="p-8 relative z-20">
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">{project.title}</h3>
                  <p className="text-gray-400 font-light mb-6 line-clamp-3 text-sm leading-relaxed">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.technologies.map((tech, i) => (
                      <span key={i} className="text-xs font-mono px-2 py-1 rounded bg-white/5 text-purple-300">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={(e) => { e.stopPropagation(); window.open(project.githubLink, '_blank'); }} className="flex items-center justify-center gap-2 text-sm text-white bg-white/10 hover:bg-purple-500/80 transition-colors px-4 py-2 rounded-full flex-1">
                      <Code size={18} /> View Code
                    </motion.button>
                    {project.liveLink && project.liveLink !== '#' ? (
                      <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={(e) => { e.stopPropagation(); window.open(project.liveLink, '_blank'); }} className="flex items-center justify-center gap-2 text-sm text-white bg-white/10 hover:bg-blue-500/80 transition-colors px-4 py-2 rounded-full flex-1">
                        <ExternalLink size={18} /> Live Demo
                      </motion.button>
                    ) : (
                      <button disabled className="flex items-center justify-center gap-2 text-sm text-gray-500 bg-white/5 px-4 py-2 rounded-full flex-1 cursor-not-allowed">
                        <ExternalLink size={18} /> Live Demo
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
