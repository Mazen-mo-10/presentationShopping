import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export const CosineSimilarity = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  const products = [
    { name: 'Product A', similarity: 0.92, color: 'from-green-500 to-emerald-500' },
    { name: 'Product B', similarity: 0.78, color: 'from-blue-500 to-cyan-500' },
    { name: 'Product C', similarity: 0.45, color: 'from-yellow-500 to-orange-500' },
    { name: 'Product D', similarity: 0.23, color: 'from-red-500 to-pink-500' },
  ];

  return (
    <div ref={ref} className="space-y-8">
      {/* Formula & Diagram */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="glass-card p-6 md:p-8"
      >
        <h3 className="text-xl font-semibold mb-6 text-center">Cosine Similarity</h3>

        {/* Formula */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={isVisible ? { scale: 1, opacity: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-center mb-8"
        >
          <div className="inline-block bg-secondary/50 rounded-xl p-6">
            <div className="text-xl md:text-2xl font-mono">
              <span className="text-primary">cos(θ)</span>
              <span className="text-muted-foreground mx-2">=</span>
              <span className="text-accent">A · B</span>
              <span className="text-muted-foreground mx-1">/</span>
              <span className="text-pink-400">(||A|| × ||B||)</span>
            </div>
          </div>
        </motion.div>

        {/* Vector Diagram */}
        <div className="relative h-64 md:h-80 w-full max-w-lg mx-auto">
          <svg viewBox="0 0 400 300" className="w-full h-full">
            {/* Grid */}
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="hsl(var(--border))" strokeWidth="0.5" opacity="0.3" />
              </pattern>
            </defs>
            <rect width="400" height="300" fill="url(#grid)" />

            {/* Origin */}
            <circle cx="50" cy="250" r="4" fill="hsl(var(--muted-foreground))" />

            {/* Query Vector (Reference) */}
            <motion.g
              initial={{ opacity: 0 }}
              animate={isVisible ? { opacity: 1 } : {}}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <motion.line
                x1="50" y1="250" x2="300" y2="80"
                stroke="hsl(var(--primary))"
                strokeWidth="3"
                initial={{ pathLength: 0 }}
                animate={isVisible ? { pathLength: 1 } : {}}
                transition={{ delay: 0.5, duration: 0.8 }}
              />
              <circle cx="300" cy="80" r="6" fill="hsl(var(--primary))" />
              <text x="310" y="75" fill="hsl(var(--primary))" fontSize="14" fontWeight="600">Query</text>
            </motion.g>

            {/* Product Vectors */}
            <motion.g
              initial={{ opacity: 0 }}
              animate={isVisible ? { opacity: 1 } : {}}
              transition={{ delay: 0.7, duration: 0.5 }}
            >
              {/* High similarity - Product A */}
              <motion.line
                x1="50" y1="250" x2="280" y2="100"
                stroke="hsl(142, 76%, 36%)"
                strokeWidth="2"
                strokeDasharray="5,5"
                initial={{ pathLength: 0 }}
                animate={isVisible ? { pathLength: 1 } : {}}
                transition={{ delay: 0.8, duration: 0.6 }}
              />
              <circle cx="280" cy="100" r="5" fill="hsl(142, 76%, 36%)" />
              <text x="290" y="105" fill="hsl(142, 76%, 36%)" fontSize="12">A (92%)</text>

              {/* Medium similarity - Product B */}
              <motion.line
                x1="50" y1="250" x2="320" y2="150"
                stroke="hsl(199, 89%, 48%)"
                strokeWidth="2"
                strokeDasharray="5,5"
                initial={{ pathLength: 0 }}
                animate={isVisible ? { pathLength: 1 } : {}}
                transition={{ delay: 0.9, duration: 0.6 }}
              />
              <circle cx="320" cy="150" r="5" fill="hsl(199, 89%, 48%)" />
              <text x="330" y="155" fill="hsl(199, 89%, 48%)" fontSize="12">B (78%)</text>

              {/* Low similarity - Product C */}
              <motion.line
                x1="50" y1="250" x2="350" y2="220"
                stroke="hsl(38, 92%, 50%)"
                strokeWidth="2"
                strokeDasharray="5,5"
                initial={{ pathLength: 0 }}
                animate={isVisible ? { pathLength: 1 } : {}}
                transition={{ delay: 1, duration: 0.6 }}
              />
              <circle cx="350" cy="220" r="5" fill="hsl(38, 92%, 50%)" />
              <text x="355" y="235" fill="hsl(38, 92%, 50%)" fontSize="12">C (45%)</text>
            </motion.g>

            {/* Angle arc for Product A */}
            <motion.path
              d="M 100 220 A 50 50 0 0 1 115 200"
              fill="none"
              stroke="hsl(var(--accent))"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={isVisible ? { pathLength: 1 } : {}}
              transition={{ delay: 1.2, duration: 0.5 }}
            />
            <motion.text
              x="85" y="195"
              fill="hsl(var(--accent))"
              fontSize="11"
              initial={{ opacity: 0 }}
              animate={isVisible ? { opacity: 1 } : {}}
              transition={{ delay: 1.4, duration: 0.3 }}
            >
              θ = 23°
            </motion.text>
          </svg>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ delay: 1, duration: 0.5 }}
          className="text-sm text-muted-foreground text-center mt-4"
        >
          Smaller angle θ between vectors = Higher similarity score
        </motion.p>
      </motion.div>

      {/* Similarity Rankings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="glass-card p-6 md:p-8"
      >
        <h3 className="text-xl font-semibold mb-6">Similarity Rankings</h3>

        <div className="space-y-4">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, x: -30 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.6 + index * 0.15, duration: 0.5 }}
              className="flex items-center gap-4"
            >
              <span className="text-sm font-medium w-24">{product.name}</span>
              <div className="flex-1 h-8 bg-secondary/50 rounded-lg overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={isVisible ? { width: `${product.similarity * 100}%` } : {}}
                  transition={{ delay: 0.8 + index * 0.15, duration: 0.8, ease: 'easeOut' }}
                  className={`h-full bg-gradient-to-r ${product.color} rounded-lg flex items-center justify-end px-3`}
                >
                  <span className="text-xs font-bold text-white">
                    {(product.similarity * 100).toFixed(0)}%
                  </span>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="mt-6 p-4 bg-accent/10 rounded-xl"
        >
          <p className="text-sm text-muted-foreground">
            <span className="text-accent font-semibold">Result:</span> Products are ranked by similarity score, with higher scores indicating better matches to the user's query.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};
