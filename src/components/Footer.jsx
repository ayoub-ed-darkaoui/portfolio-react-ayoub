import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 backdrop-blur-md mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <Link to="/" className="text-2xl font-bold tracking-tighter text-slate-800 dark:text-slate-50">
              Ayoub<span className="text-indigo-500">.Ed-Darkaoui</span>
            </Link>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed max-w-sm">
              Thank you for visiting my portfolio. I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">Quick Links</h3>
            <ul className="space-y-2">
              {['Home', 'About', 'Projects', 'Contact'].map((link) => (
                <li key={link}>
                  <Link 
                    to={link === 'Home' ? '/' : `/${link.toLowerCase()}`}
                    className="text-slate-600 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors text-sm inline-block"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact & Social */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">Connect</h3>
            <div className="flex flex-col space-y-3">
              <div className="flex items-center space-x-3 text-slate-600 dark:text-slate-400 text-sm">
                <MapPin size={18} className="text-indigo-500" />
                <span>Casablanca, Morocco</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-600 dark:text-slate-400 text-sm">
                <Mail size={18} className="text-indigo-500" />
                <a href="https://mail.google.com/mail/u/0/#inbox" className="hover:text-indigo-500 transition-colors">ayoubdarkaoui006@gmail.com</a>
              </div>
              <div className="pt-2 flex items-center space-x-4">
                <a href="https://www.linkedin.com/in/ayoub-darkaoui-69a6513a9/" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-[#0A66C2] dark:hover:text-[#0A66C2] transition-colors" data-cursor-hover="true" aria-label="LinkedIn">
                  <FaLinkedin size={24} />
                </a>
                <a href="https://github.com/ayoub-ed-darkaoui" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors" data-cursor-hover="true" aria-label="GitHub">
                  <FaGithub size={24} />
                </a>
                <a href="https://wa.me/212711102367" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-[#25D366] dark:hover:text-[#25D366] transition-colors" data-cursor-hover="true" aria-label="WhatsApp">
                  <FaWhatsapp size={24} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 text-center">
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            © {new Date().getFullYear()} Ayoub Ed-Darkaoui. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
