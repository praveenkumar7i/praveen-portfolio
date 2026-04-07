import { Code, User } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-8 border-t border-white/10 bg-[#050505] relative z-10">
      <div className="container mx-auto px-6 max-w-6xl flex flex-col md:flex-row items-center justify-between">
        
        <div className="mb-4 md:mb-0">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Praveen Kumar Y. All rights reserved.
          </p>
        </div>
        
        <div className="flex items-center space-x-6">
          <a href="https://github.com/praveenkumar7i" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white hover:scale-110 transition-all">
            <Code size={20} />
          </a>
          <a href="https://linkedin.com/in/praveen-kumar-y-97i" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white hover:scale-110 transition-all">
            <User size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
