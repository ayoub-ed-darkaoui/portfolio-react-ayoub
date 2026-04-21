import { useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const contactVariants = {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } },
    exit: { opacity: 0, scale: 1.05, transition: { duration: 0.3 } },
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent! (Mock functionality)');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <PageWrapper variants={contactVariants} className="min-h-[calc(100vh-5rem)] py-12 md:py-20 flex items-center">
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-start">
        
        {/* Contact Info */}
        <div className="space-y-10">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Let's <span className="text-indigo-400">Connect</span>
            </h1>
            <p className="text-lg text-slate-400 max-w-md">
              Whether you have a question, a project idea, or just want to say hi, my inbox is always open. I'll try my best to get back to you!
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center space-x-4 text-slate-300 hover:text-indigo-400 transition-colors" data-cursor-hover="true">
              <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-indigo-400">
                <Mail size={24} />
              </div>
              <span className="text-lg">ayoubdarkaoui006@gmail.com</span>
            </div>
            <div className="flex items-center space-x-4 text-slate-300 hover:text-indigo-400 transition-colors" data-cursor-hover="true">
              <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-indigo-400">
                <MapPin size={24} />
              </div>
              <span className="text-lg">Casablanca, Morocco</span>
            </div>
            <div className="flex items-center space-x-4 text-slate-300 hover:text-indigo-400 transition-colors" data-cursor-hover="true">
              <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-indigo-400">
                <Phone size={24} />
              </div>
              <span className="text-lg">+212 7 11 10 23 67</span>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-slate-800/40 backdrop-blur-md border border-slate-700/50 p-8 rounded-2xl shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="name" className="block text-sm font-medium text-slate-300">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                placeholder="your name"
                data-cursor-hover="true"
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-slate-300">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                placeholder="[EMAIL_ADDRESS]"
                data-cursor-hover="true"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="block text-sm font-medium text-slate-300">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
                placeholder="What's on your mind?"
                data-cursor-hover="true"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-lg flex items-center justify-center space-x-2 transition-transform hover:scale-[1.02] active:scale-[0.98]"
              data-cursor-hover="true"
            >
              <span>Send Message</span>
              <Send size={18} />
            </button>
          </form>
        </div>

      </div>
    </PageWrapper>
  );
};

export default Contact;
