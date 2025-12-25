import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { ArrowRight, Languages, Type, Filter, Hash, Cpu } from 'lucide-react';

const pipelineSteps = [
  {
    icon: Type,
    title: 'Raw Input',
    description: 'User query received',
    example: '"iPhone 15 برو ماكس 256GB"',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: Languages,
    title: 'Language Detection',
    description: 'Detect Arabic/English',
    example: 'Mixed: AR + EN',
    color: 'from-purple-500 to-purple-600',
  },
  {
    icon: Filter,
    title: 'Tokenization',
    description: 'Split into tokens',
    example: '["iPhone", "15", "برو", "ماكس", "256GB"]',
    color: 'from-pink-500 to-pink-600',
  },
  {
    icon: Hash,
    title: 'Stopword Removal',
    description: 'Remove common words',
    example: '["iPhone", "15", "برو", "ماكس", "256GB"]',
    color: 'from-orange-500 to-orange-600',
  },
  {
    icon: Cpu,
    title: 'Feature Vectors',
    description: 'TF-IDF vectorization',
    example: '[0.32, 0.18, 0.45, ...]',
    color: 'from-cyan-500 to-cyan-600',
  },
];

export const NLPPipeline = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <div ref={ref} className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="glass-card p-6 md:p-8"
      >
        <h3 className="text-xl font-semibold mb-8 text-center">NLP Processing Pipeline</h3>

        {/* Desktop Flow */}
        <div className="hidden lg:block">
          <div className="flex items-center justify-between gap-2">
            {pipelineSteps.map((step, index) => (
              <div key={step.title} className="flex items-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.2 + index * 0.15, duration: 0.5 }}
                  className="flex flex-col items-center text-center w-40"
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-3 shadow-lg`}
                  >
                    <step.icon className="w-7 h-7 text-white" />
                  </motion.div>
                  <h4 className="font-semibold text-sm mb-1">{step.title}</h4>
                  <p className="text-xs text-muted-foreground mb-2">{step.description}</p>
                  <code className="text-[10px] bg-secondary/50 px-2 py-1 rounded font-mono text-primary break-all">
                    {step.example}
                  </code>
                </motion.div>

                {index < pipelineSteps.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.4 + index * 0.15, duration: 0.3 }}
                    className="mx-2"
                  >
                    <ArrowRight className="w-5 h-5 text-primary/50" />
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Flow */}
        <div className="lg:hidden space-y-4">
          {pipelineSteps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: -20 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
              className="flex items-start gap-4"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center shrink-0`}>
                <step.icon className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-sm">{step.title}</h4>
                <p className="text-xs text-muted-foreground mb-1">{step.description}</p>
                <code className="text-xs bg-secondary/50 px-2 py-1 rounded font-mono text-primary inline-block">
                  {step.example}
                </code>
              </div>
              {index < pipelineSteps.length - 1 && (
                <div className="absolute left-6 mt-14 h-4 w-0.5 bg-gradient-to-b from-primary/50 to-transparent" />
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Language Support */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="glass-card p-6 md:p-8"
      >
        <h3 className="text-xl font-semibold mb-6">Bilingual Support</h3>

        <div className="grid md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="bg-secondary/50 rounded-xl p-4"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🇺🇸</span>
              <span className="font-semibold">English</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Stopwords:</span>
                <span className="font-mono text-primary">NLTK English</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tokenizer:</span>
                <span className="font-mono text-primary">word_tokenize</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Example:</span>
                <span className="font-mono text-accent">"the blue iPhone"</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="bg-secondary/50 rounded-xl p-4"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🇸🇦</span>
              <span className="font-semibold">Arabic</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Stopwords:</span>
                <span className="font-mono text-primary">NLTK Arabic</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tokenizer:</span>
                <span className="font-mono text-primary">word_tokenize</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Example:</span>
                <span className="font-mono text-accent">"الهاتف الأزرق"</span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ delay: 1, duration: 0.5 }}
          className="mt-6 code-block text-sm"
        >
          <pre className="text-green-400">
{`def detect_language(text):
    try:
        lang = detect(text)
        return 'ar' if lang == 'ar' else 'en'
    except:
        return 'en'  # Default fallback`}
          </pre>
        </motion.div>
      </motion.div>
    </div>
  );
};
