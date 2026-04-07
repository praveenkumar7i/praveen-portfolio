import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-8">
              About <span className="text-gradient">Me</span>
            </h2>
            
            <div className="prose prose-invert max-w-none">
              <p className="text-lg text-gray-300 leading-relaxed mb-6 font-light">
                I am an Information Science undergraduate with industry research experience in ML-based IoT data analysis under Nokia (NBUC collaboration).
              </p>
              <p className="text-lg text-gray-300 leading-relaxed mb-6 font-light">
                My core expertise lies in machine learning, network traffic analysis, generative AI, and building data-driven intelligent systems. 
              </p>
              <p className="text-lg text-gray-300 leading-relaxed font-light">
                Passionate about developing scalable, real-world AI solutions for networking and software applications, bringing high-impact designs to life with modern web frameworks.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              {[
                { label: 'Degree', value: 'B.E. Information Science' },
                { label: 'College', value: 'BMS College of Engineering' },
                { label: 'Graduation', value: '2027' },
              ].map((item, index) => (
                <div key={index} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
                  <h4 className="text-sm text-gray-500 uppercase tracking-wider mb-2">{item.label}</h4>
                  <p className="text-lg font-medium text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
