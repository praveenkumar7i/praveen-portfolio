import { motion } from "framer-motion";

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Professional <span className="text-gradient">Experience</span>
          </h2>
        </motion.div>

        <div className="relative border-l border-white/10 ml-4 md:ml-0 md:border-l-0 md:pl-0">
          {/* Main Timeline Line for desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2"></div>
          
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 relative flex flex-col md:flex-row items-center w-full"
          >
            {/* Dot */}
            <div className="absolute left-[-5px] md:left-1/2 w-3 h-3 bg-purple-500 rounded-full shadow-[0_0_15px_#a855f7] md:-translate-x-[6px] top-6 md:top-auto"></div>
            
            <div className="w-full md:w-1/2 md:pr-12 pl-8 md:pl-0 text-left md:text-right mb-4 md:mb-0">
              <h3 className="text-2xl font-bold text-white mb-2">Industry Research Project Intern</h3>
              <div className="text-purple-400 font-medium mb-1">Nokia (NBUC)</div>
              <div className="text-sm text-gray-500 font-mono">06/2025 – 12/2025</div>
            </div>
            
            <div className="w-full md:w-1/2 md:pl-12 pl-8 md:pl-0">
              <div className="glass p-6 md:p-8 rounded-2xl hover:bg-white/5 transition-colors text-left border-l-2 border-l-purple-500/50 md:border-l-0 md:border-r-2 md:border-r-purple-500/50 hover:border-r-purple-500 mx-auto">
                <ul className="space-y-3 text-gray-300 font-light text-sm md:text-base">
                  <li className="flex gap-2">
                    <span className="text-purple-500">▹</span>
                    Developed ensemble-based ML models (stacking) achieving <strong className="text-white mx-1">77% accuracy</strong> in IoT botnet detection.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-500">▹</span>
                    Generated synthetic datasets to simulate IoT attack patterns and improve model generalization.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-500">▹</span>
                    Processed large-scale PCAP data (7–10 lakh instances) into image-based representations for CNN.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-500">▹</span>
                    Optimized computational efficiency emphasizing reduced memory usage and faster inference time.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-500">▹</span>
                    Applied SMOTE to handle class imbalance, improving robustness.
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
