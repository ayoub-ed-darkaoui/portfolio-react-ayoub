import { motion } from 'framer-motion';
import { Code2, Monitor, Layout, Server, Database, GitBranch, Wrench, GraduationCap } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

const About = () => {
  const aboutVariants = {
    initial: { opacity: 0, x: -100 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } },
    exit: { opacity: 0, x: 100, transition: { duration: 0.4 } },
  };

  const education = [
    {
      title: "Web Development Certification",
      institution: "Nouaceur Wings",
      year: "2026 - en cours",
      description: "Intensive training program focused on modern frontend and backend web technologies."
    },
    {
      title: "Management Student at University",
      institution: "Hassan II University",
      year: "2025 - en cours",
      description: "Business administration, corporate strategy, and project management fundamentals."
    },
    {
      title: "Baccalaureate in Physical Sciences",
      institution: "El Farabi High School",
      year: "2024 - 2025", 
      description: "Strong foundation in analytics, mathematics, and natural sciences."
    }
  ];

  const skillCategories = {
    Frontend: [
      { name: 'React', icon: Layout },
      { name: 'JavaScript (ES6)', icon: Code2 },
      { name: 'Tailwind CSS', icon: Monitor },
      { name: 'HTML', icon: Code2 },
      { name: 'CSS', icon: Code2 },
    ],
    Backend: [
      { name: 'MongoDB', icon: Database },
      { name: 'Node.js', icon: Server },
    ],
    Tools: [
      { name: 'VS Code', icon: Wrench },
      { name: 'Git & GitHub', icon: GitBranch },
    ]
  };

  return (
    <PageWrapper variants={aboutVariants} className="min-h-[calc(100vh-5rem)] py-12 md:py-24">
      <div className="max-w-5xl mx-auto space-y-24">
        
        {/* Intro Section */}
        <div className="space-y-6 text-center md:text-left">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-slate-50"
          >
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">Me</span>
          </motion.h1>
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.2 }}
            className="w-20 h-1.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mx-auto md:mx-0 origin-left"
          ></motion.div>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed font-light max-w-3xl"
          >
            I am a passionate Frontend Developer dedicated to creating elegant, user-centric web applications. 
            Blending technical proficiency with strategic management insights, I turn complex problems into intuitive, beautiful interfaces that drive results.
          </motion.p>
        </div>

        {/* Education Timeline */}
        <div className="space-y-12">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex items-center space-x-3"
          >
            <GraduationCap className="text-indigo-500" size={32} />
            <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-50">Education Journey</h2>
          </motion.div>
          
          <div className="relative border-l-2 border-indigo-200 dark:border-indigo-900 ml-4 pl-8 space-y-10">
            {education.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                {/* Glowing Dot */}
                <div className="absolute -left-[43px] top-1.5 w-5 h-5 rounded-full bg-indigo-500 border-4 border-white dark:border-slate-900 shadow-[0_0_15px_rgba(99,102,241,0.6)]" />
                
                <div className="bg-white/50 dark:bg-slate-800/40 backdrop-blur-sm border border-slate-200 dark:border-slate-700 p-6 rounded-2xl hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-300">
                  <span className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm tracking-wider uppercase mb-2 block">{item.year}</span>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-1">{item.title}</h3>
                  <h4 className="text-md font-medium text-slate-600 dark:text-slate-400 mb-3">{item.institution}</h4>
                  <p className="text-slate-500 dark:text-slate-400">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Skills Bento Grid */}
        <div className="space-y-12">
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-3xl font-bold text-center md:text-left text-slate-900 dark:text-slate-50"
          >
            Technical Arsenal
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Frontend Bento Box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="md:col-span-2 bg-gradient-to-br from-white to-slate-50 dark:from-slate-800/60 dark:to-slate-800/20 backdrop-blur-md border border-slate-200 dark:border-slate-700 p-8 rounded-3xl shadow-sm hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-3">
                <Layout className="text-indigo-500" /> Frontend
              </h3>
              <div className="flex flex-wrap gap-4">
                {skillCategories.Frontend.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <div key={skill.name} className="flex items-center gap-2 bg-white dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 px-4 py-3 rounded-xl">
                      <Icon size={20} className="text-indigo-500" />
                      <span className="font-medium text-slate-700 dark:text-slate-200">{skill.name}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Backend Bento Box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="md:col-span-1 bg-gradient-to-bl from-white to-slate-50 dark:from-slate-800/60 dark:to-slate-800/20 backdrop-blur-md border border-slate-200 dark:border-slate-700 p-8 rounded-3xl shadow-sm hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-3">
                <Database className="text-purple-500" /> Backend
              </h3>
              <div className="flex flex-col gap-4">
                {skillCategories.Backend.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <div key={skill.name} className="flex items-center gap-2 bg-white dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 px-4 py-3 rounded-xl w-full">
                      <Icon size={20} className="text-purple-500" />
                      <span className="font-medium text-slate-700 dark:text-slate-200">{skill.name}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Tools Bento Box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.01 }}
              className="md:col-span-3 bg-gradient-to-t from-white to-slate-50 dark:from-slate-800/40 dark:to-slate-800/10 backdrop-blur-md border border-slate-200 dark:border-slate-700 p-8 rounded-3xl shadow-sm hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-3 justify-center md:justify-start">
                <Wrench className="text-indigo-400" /> Essential Tools
              </h3>
              <div className="flex flex-wrap justify-center md:justify-start gap-4">
                {skillCategories.Tools.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <div key={skill.name} className="flex items-center gap-2 bg-white dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 px-6 py-4 rounded-xl">
                      <Icon size={20} className="text-indigo-400" />
                      <span className="font-medium text-slate-700 dark:text-slate-200">{skill.name}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>

      </div>
    </PageWrapper>
  );
};

export default About;
