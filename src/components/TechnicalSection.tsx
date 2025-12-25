import { useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { TFIDFVisualization } from './TFIDFVisualization';
import { CosineSimilarity } from './CosineSimilarity';
import { NLPPipeline } from './NLPPipeline';
import { CodeSnippets } from './CodeSnippets';
import { Calculator, Compass, Cpu, Code2 } from 'lucide-react';

const tabs = [
  { id: 'tfidf', label: 'TF-IDF', icon: Calculator, component: TFIDFVisualization },
  { id: 'cosine', label: 'Cosine Similarity', icon: Compass, component: CosineSimilarity },
  { id: 'nlp', label: 'NLP Pipeline', icon: Cpu, component: NLPPipeline },
  { id: 'code', label: 'Code Snippets', icon: Code2, component: CodeSnippets },
];

export const TechnicalSection = () => {
  const [activeTab, setActiveTab] = useState('tfidf');
  const { ref, isVisible } = useScrollAnimation();

  const ActiveComponent = tabs.find(t => t.id === activeTab)?.component || TFIDFVisualization;

  return (
    <section id="technical" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />

      <div className="section-container relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            Technical Deep Dive
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="gradient-text">Under the Hood</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore the algorithms and techniques powering intelligent product matching
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {tabs.map((tab, index) => (
            <motion.button
              key={tab.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-all ${
                activeTab === tab.id
                  ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25'
                  : 'bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Content Area */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <ActiveComponent />
        </motion.div>
      </div>
    </section>
  );
};
