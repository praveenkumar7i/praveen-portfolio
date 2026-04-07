import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { Code2, Database, BrainCircuit, TerminalSquare } from "lucide-react";

// Helper map for lucide icons since DB stores names
const getIcon = (category) => {
  switch (category) {
    case 'Languages': return <Code2 className="w-8 h-8 mb-4 text-purple-400" />;
    case 'Web': return <TerminalSquare className="w-8 h-8 mb-4 text-pink-400" />;
    case 'ML & AI': return <BrainCircuit className="w-8 h-8 mb-4 text-blue-400" />;
    case 'Databases & Tools': return <Database className="w-8 h-8 mb-4 text-emerald-400" />;
    default: return <Code2 className="w-8 h-8 mb-4 text-gray-400" />;
  }
};

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
        const res = await axios.get(`${apiUrl}/skills`);
        console.log("Skills API Response:", res.data);
        setSkills(res.data);
      } catch (error) {
        console.error("Failed to fetch skills. Error details:", error.response || error.message || error);
      } finally {
        setLoading(false);
      }
    };
    fetchSkills();
  }, []);

  const categories = [...new Set(skills.map(s => s.category))];

  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Technical <span className="text-gradient">Arsenal</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Tools and technologies I use to build scalable, high-performance systems.</p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center"><div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin"></div></div>
        ) : skills.length === 0 ? (
          <div className="text-center py-20 text-gray-400 glass rounded-3xl">No skills data available.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, idx) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass p-6 rounded-3xl group hover:-translate-y-2 transition-transform duration-300"
              >
                {getIcon(category)}
                <h3 className="text-xl font-semibold mb-4 text-white">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skills.filter(s => s.category === category).map(skill => (
                    <span 
                      key={skill._id} 
                      className="px-3 py-1 text-sm bg-white/5 border border-white/10 rounded-full text-gray-300 group-hover:border-purple-500/30 transition-colors"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Skills;
