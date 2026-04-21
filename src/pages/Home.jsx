import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageWrapper from '../components/PageWrapper';

const Home = () => {
  const homeVariants = {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: 'easeOut', staggerChildren: 0.15 } },
    exit: { opacity: 0, scale: 1.05, transition: { duration: 0.3 } },
  };

  const childVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <PageWrapper variants={homeVariants} className="min-h-[calc(100vh-5rem)] flex items-center justify-center py-12 md:py-0">
      <div className="w-full flex w-full flex-col-reverse md:flex-row gap-12 items-center justify-between">
        {/* Text Section */}
        <motion.div 
          className="flex-1 flex flex-col space-y-6 text-center md:text-left"
          variants={homeVariants}
          initial="initial"
          animate="animate"
        >
          <motion.h1 variants={childVariants} className="text-5xl md:text-7xl font-extrabold tracking-tight">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">AYOUB ED-DARKAOUI</span>
          </motion.h1>
          <motion.h2 variants={childVariants} className="text-xl md:text-3xl text-slate-700 dark:text-slate-300 font-medium">
            Frontend Developer | React
          </motion.h2>
          <motion.p variants={childVariants} className="max-w-lg mx-auto md:mx-0 text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
            I craft responsive, dynamic, and beautiful web experiences using modern technologies. Let's build something amazing together.
          </motion.p>
          
          <motion.div variants={childVariants} className="pt-4">
            <Link 
              to="/projects" 
              className="inline-flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-full font-medium transition-all hover:scale-105 active:scale-95 shadow-lg hover:shadow-indigo-500/25"
              data-cursor-hover="true"
            >
              <span>View My Work</span>
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </motion.div>

        {/* Image Section */}
        <motion.div 
          className="flex-1 flex justify-center md:justify-end"
          variants={childVariants}
          initial="initial"
          animate="animate"
        >
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="relative w-64 h-64 md:w-80 md:h-80 rounded-full p-2 bg-gradient-to-tr from-indigo-500 to-purple-500 shadow-2xl shadow-indigo-500/20"
          >
            <motion.div
              whileHover={{ scale: 1.05, rotate: 2 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="w-full h-full rounded-full overflow-hidden bg-slate-200 dark:bg-slate-800"
            >
              <img 
                src="costum.png" 
                alt="Ayoub Profile" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </PageWrapper>
  );
};

export default Home;
