import { motion } from 'framer-motion';
import { useScrollAnimation, useCountUp } from '@/hooks/useScrollAnimation';

const technologies = [
  { name: 'Python', icon: '🐍', category: 'Backend' },
  { name: 'Flask', icon: '🌶️', category: 'Framework' },
  { name: 'NLTK', icon: '📚', category: 'NLP' },
  { name: 'scikit-learn', icon: '🤖', category: 'ML' },
  { name: 'BeautifulSoup', icon: '🍜', category: 'Scraping' },
  { name: 'asyncio', icon: '⚡', category: 'Async' },
  { name: 'React', icon: '⚛️', category: 'Frontend' },
  { name: 'TailwindCSS', icon: '🎨', category: 'Styling' },
];

const stats = [
  { label: 'Pipeline Stages', value: 9, suffix: '' },
  { label: 'Platforms', value: 3, suffix: '' },
  { label: 'Scoring Factors', value: 4, suffix: '' },
  { label: 'Languages', value: 2, suffix: '' },
];

export const TechStack = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="techstack" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      
      <div className="section-container relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-pink-500/10 text-pink-400 text-sm font-medium mb-4">
            Technology Stack
          </span>
          <h2 className="text-3xl md:text-4xl font-bold gradient-text">Built With</h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass-card-glow p-4 text-center"
            >
              <div className="text-3xl mb-2">{tech.icon}</div>
              <div className="font-semibold text-sm">{tech.name}</div>
              <div className="text-xs text-muted-foreground">{tech.category}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Statistics = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="statistics" className="py-24 relative">
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-green-500/10 text-green-400 text-sm font-medium mb-4">
            By The Numbers
          </span>
          <h2 className="text-3xl md:text-4xl font-bold gradient-text">Project Statistics</h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
};

const StatCard = ({ stat, index, isVisible }: { stat: typeof stats[0]; index: number; isVisible: boolean }) => {
  const count = useCountUp(stat.value, 1500, isVisible);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15 }}
      className="glass-card p-6 text-center"
    >
      <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
        {count}{stat.suffix}
      </div>
      <div className="text-sm text-muted-foreground">{stat.label}</div>
    </motion.div>
  );
};

export const Footer = () => (
  <footer className="py-12 border-t border-border">
    <div className="section-container text-center">
      <div className="text-2xl font-bold gradient-text mb-2">Smart Shopping Assistant</div>
      <p className="text-muted-foreground text-sm">NLP-Powered Product Search & Ranking System</p>
      <p className="text-muted-foreground text-xs mt-4">© 2024 - Academic Project Presentation</p>
    </div>
  </footer>
);
