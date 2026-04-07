import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { Send, MapPin, Mail, Phone, Code } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ submitting: false, success: false, error: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, success: false, error: '' });
    
    try {
      const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
      await axios.post(`${apiUrl}/contact`, formData);
      setStatus({ submitting: false, success: true, error: '' });
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus(s => ({ ...s, success: false })), 5000);
    } catch (err) {
      console.error("Contact form error:", err.response || err.message || err);
      setStatus({ submitting: false, success: false, error: "Something went wrong. Please try again." });
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-screen h-[500px] bg-purple-600/5 rounded-[100%] blur-[120px] pointer-events-none"></div>
      
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Let's <span className="text-gradient">Connect</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Open for roles, collaborations, and discussions. Feel free to drop a message.</p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/3 flex flex-col justify-center space-y-8"
          >
            <div className="flex items-center gap-6 p-6 glass rounded-2xl hover:bg-white/5 transition-colors">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-500/20 text-blue-400">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="text-sm text-gray-400 mb-1">Email</h4>
                <a href="mailto:praveenkumar.is23@bmsce.ac.in" className="text-white hover:text-blue-400 transition-colors font-medium text-sm md:text-base">praveenkumar.is23@bmsce.ac.in</a>
              </div>
            </div>

            <div className="flex items-center gap-6 p-6 glass rounded-2xl hover:bg-white/5 transition-colors">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-purple-500/20 text-purple-400">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="text-sm text-gray-400 mb-1">Phone</h4>
                <a href="tel:+918971872033" className="text-white hover:text-purple-400 transition-colors font-medium">+91-8971872033</a>
              </div>
            </div>

            <div className="flex items-center gap-6 p-6 glass rounded-2xl hover:bg-white/5 transition-colors">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-pink-500/20 text-pink-400">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="text-sm text-gray-400 mb-1">Location</h4>
                <span className="text-white font-medium">Bangalore, Karnataka</span>
              </div>
            </div>

            <div className="flex items-center gap-6 p-6 glass rounded-2xl hover:bg-white/5 transition-colors cursor-pointer" onClick={() => window.open('https://github.com/praveenkumar7i', '_blank')}>
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-indigo-500/20 text-indigo-400">
                <Code size={24} />
              </div>
              <div>
                <h4 className="text-sm text-gray-400 mb-1">GitHub</h4>
                <a href="https://github.com/praveenkumar7i" target="_blank" rel="noreferrer" className="text-white hover:text-indigo-400 transition-colors font-medium text-sm md:text-base">github.com/praveenkumar7i</a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-2/3 glass p-8 md:p-12 rounded-3xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="relative group">
                  <input
                    type="text"
                    name="name"
                    id="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-gray-600 focus:border-purple-500 text-white px-0 py-3 outline-none transition-colors peer placeholder-transparent"
                    placeholder="Name"
                  />
                  <label htmlFor="name" className="absolute left-0 -top-3.5 text-gray-500 text-xs transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-purple-500 pointer-events-none">Name</label>
                </div>
                
                <div className="relative group">
                  <input
                    type="email"
                    name="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-gray-600 focus:border-purple-500 text-white px-0 py-3 outline-none transition-colors peer placeholder-transparent"
                    placeholder="Email"
                  />
                  <label htmlFor="email" className="absolute left-0 -top-3.5 text-gray-500 text-xs transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-purple-500 pointer-events-none">Email Address</label>
                </div>
              </div>

              <div className="relative group">
                <textarea
                  name="message"
                  id="message"
                  required
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-gray-600 focus:border-purple-500 text-white px-0 py-3 outline-none transition-colors peer placeholder-transparent resize-none"
                  placeholder="Message"
                ></textarea>
                <label htmlFor="message" className="absolute left-0 -top-3.5 text-gray-500 text-xs transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-purple-500 pointer-events-none">Your Message</label>
              </div>

              <button
                type="submit"
                disabled={status.submitting}
                className="w-full py-4 mt-4 rounded-xl relative overflow-hidden group bg-white/5 border border-white/10 hover:border-purple-500/50 transition-colors"
              >
                <div className="absolute inset-0 w-0 bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-500 ease-out group-hover:w-full opacity-20"></div>
                <div className="relative flex items-center justify-center gap-2 text-white font-medium">
                  {status.submitting ? 'Sending...' : (
                    <>Send Message <Send size={18} /></>
                  )}
                </div>
              </button>

              {status.success && (
                <p className="text-green-400 text-sm text-center mt-4 border border-green-400/20 bg-green-400/10 py-2 rounded">Message sent successfully!</p>
              )}
              {status.error && (
                <p className="text-red-400 text-sm text-center mt-4 border border-red-400/20 bg-red-400/10 py-2 rounded">{status.error}</p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
