import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export const TFIDFVisualization = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  const terms = [
    { term: 'iphone', tf: 0.25, idf: 2.3, tfidf: 0.575 },
    { term: 'pro', tf: 0.25, idf: 1.8, tfidf: 0.45 },
    { term: 'max', tf: 0.25, idf: 1.5, tfidf: 0.375 },
    { term: '256gb', tf: 0.25, idf: 3.1, tfidf: 0.775 },
  ];

  return (
    <div ref={ref} className="space-y-8">
      {/* Formula Display */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="glass-card p-6 md:p-8"
      >
        <h3 className="text-xl font-semibold mb-6 text-center">TF-IDF Formula</h3>
        
        <div className="flex flex-col items-center gap-6">
          {/* Main Formula */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={isVisible ? { scale: 1, opacity: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-2xl md:text-3xl font-mono text-center"
          >
            <span className="text-primary">TF-IDF</span>
            <span className="text-muted-foreground mx-2">=</span>
            <span className="text-accent">TF(t,d)</span>
            <span className="text-muted-foreground mx-2">×</span>
            <span className="text-pink-400">IDF(t)</span>
          </motion.div>

          {/* Component Breakdowns */}
          <div className="grid md:grid-cols-2 gap-6 w-full mt-4">
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              animate={isVisible ? { x: 0, opacity: 1 } : {}}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="bg-secondary/50 rounded-xl p-4"
            >
              <div className="text-lg font-mono text-accent mb-2">TF(t,d) = Term Frequency</div>
              <div className="text-sm text-muted-foreground mb-3">
                How often a term appears in a document
              </div>
              <div className="code-block text-sm">
                <code>TF(t,d) = count(t in d) / total terms in d</code>
              </div>
            </motion.div>

            <motion.div
              initial={{ x: 30, opacity: 0 }}
              animate={isVisible ? { x: 0, opacity: 1 } : {}}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="bg-secondary/50 rounded-xl p-4"
            >
              <div className="text-lg font-mono text-pink-400 mb-2">IDF(t) = Inverse Document Frequency</div>
              <div className="text-sm text-muted-foreground mb-3">
                How rare/important a term is across all documents
              </div>
              <div className="code-block text-sm">
                <code>IDF(t) = log(N / df(t))</code>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Animated Example */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="glass-card p-6 md:p-8"
      >
        <h3 className="text-xl font-semibold mb-6">Example Calculation</h3>
        <p className="text-muted-foreground mb-6">
          Query: <span className="text-primary font-mono">"iPhone Pro Max 256GB"</span>
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4">Term</th>
                <th className="text-center py-3 px-4">TF</th>
                <th className="text-center py-3 px-4">IDF</th>
                <th className="text-center py-3 px-4">TF-IDF</th>
                <th className="text-right py-3 px-4">Weight</th>
              </tr>
            </thead>
            <tbody>
              {terms.map((term, index) => (
                <motion.tr
                  key={term.term}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.4 }}
                  className="border-b border-border/50"
                >
                  <td className="py-3 px-4 font-mono text-foreground">{term.term}</td>
                  <td className="text-center py-3 px-4 text-accent">{term.tf.toFixed(2)}</td>
                  <td className="text-center py-3 px-4 text-pink-400">{term.idf.toFixed(2)}</td>
                  <td className="text-center py-3 px-4 text-primary font-semibold">{term.tfidf.toFixed(3)}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-end gap-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isVisible ? { width: `${term.tfidf * 100}%` } : {}}
                        transition={{ delay: 0.8 + index * 0.1, duration: 0.6 }}
                        className="h-2 bg-gradient-to-r from-primary to-accent rounded-full"
                        style={{ maxWidth: '80px' }}
                      />
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ delay: 1, duration: 0.5 }}
          className="mt-6 p-4 bg-primary/10 rounded-xl"
        >
          <p className="text-sm text-muted-foreground">
            <span className="text-primary font-semibold">Key Insight:</span> Terms like "256GB" have higher TF-IDF scores because they appear in fewer product titles, making them more distinctive for matching.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};
