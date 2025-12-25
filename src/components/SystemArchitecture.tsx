import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquare, Wand2, Tag, Search, Globe, Sparkles, 
  BarChart3, SlidersHorizontal, Layout, ChevronRight, X
} from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const pipelineStages = [
  {
    id: 1,
    icon: MessageSquare,
    title: 'User Input',
    subtitle: 'Query Reception',
    color: 'from-blue-500 to-blue-600',
    description: 'Natural language search query from user interface',
    input: '"iPhone 15 Pro Max 256GB blue"',
    output: 'Raw query string passed to preprocessing',
    code: `def receive_query(request):
    query = request.form.get('search_query')
    return query.strip()`
  },
  {
    id: 2,
    icon: Wand2,
    title: 'Text Preprocessing',
    subtitle: 'NLP Pipeline',
    color: 'from-purple-500 to-purple-600',
    description: 'Tokenization, stopword removal, and language detection',
    input: '"iPhone 15 Pro Max 256GB blue"',
    output: '["iphone", "15", "pro", "max", "256gb", "blue"]',
    code: `def preprocess_text(text):
    # Language detection
    lang = detect(text)
    # Tokenization & cleaning
    tokens = word_tokenize(text.lower())
    stop_words = get_stopwords(lang)
    return [t for t in tokens if t not in stop_words]`
  },
  {
    id: 3,
    icon: Tag,
    title: 'Attribute Extraction',
    subtitle: 'Feature Parsing',
    color: 'from-pink-500 to-pink-600',
    description: 'Extract brand, model, color, storage, and other attributes',
    input: '["iphone", "15", "pro", "max", "256gb", "blue"]',
    output: '{brand: "Apple", model: "iPhone 15 Pro Max", storage: "256GB", color: "blue"}',
    code: `def extract_attributes(tokens):
    attributes = {}
    patterns = load_patterns()
    for token in tokens:
        for attr, pattern in patterns.items():
            if re.match(pattern, token):
                attributes[attr] = token
    return attributes`
  },
  {
    id: 4,
    icon: Search,
    title: 'Query Building',
    subtitle: 'Search Optimization',
    color: 'from-orange-500 to-orange-600',
    description: 'Construct optimized search queries for each platform',
    input: '{brand: "Apple", model: "iPhone 15 Pro Max", storage: "256GB"}',
    output: 'Platform-specific query strings',
    code: `def build_queries(attributes):
    queries = {}
    for platform in PLATFORMS:
        query = platform.format_query(attributes)
        queries[platform.name] = query
    return queries`
  },
  {
    id: 5,
    icon: Globe,
    title: 'Web Scraping',
    subtitle: 'Multi-Platform',
    color: 'from-cyan-500 to-cyan-600',
    description: 'Concurrent scraping from Amazon, Noon, and Jumia',
    input: 'Formatted queries for each platform',
    output: 'Raw HTML/JSON product data',
    code: `async def scrape_platforms(queries):
    tasks = [
        scrape_amazon(queries['amazon']),
        scrape_noon(queries['noon']),
        scrape_jumia(queries['jumia'])
    ]
    return await asyncio.gather(*tasks)`
  },
  {
    id: 6,
    icon: Sparkles,
    title: 'Data Cleaning',
    subtitle: 'Normalization',
    color: 'from-green-500 to-green-600',
    description: 'Clean, normalize, and structure scraped product data',
    input: 'Raw product HTML/JSON',
    output: 'Structured product objects with unified schema',
    code: `def clean_product_data(raw_data):
    products = []
    for item in raw_data:
        product = {
            'title': clean_title(item['title']),
            'price': normalize_price(item['price']),
            'image': item['image_url'],
            'platform': item['source']
        }
        products.append(product)
    return products`
  },
  {
    id: 7,
    icon: BarChart3,
    title: 'Relevance Scoring',
    subtitle: 'TF-IDF + Cosine',
    color: 'from-yellow-500 to-yellow-600',
    description: 'Calculate relevance using TF-IDF and Cosine Similarity',
    input: 'Product titles + Original query',
    output: 'Ranked products with similarity scores',
    code: `def calculate_relevance(products, query):
    vectorizer = TfidfVectorizer()
    tfidf_matrix = vectorizer.fit_transform(
        [query] + [p['title'] for p in products]
    )
    similarities = cosine_similarity(
        tfidf_matrix[0:1], tfidf_matrix[1:]
    )[0]
    return sorted(zip(products, similarities), 
                  key=lambda x: x[1], reverse=True)`
  },
  {
    id: 8,
    icon: SlidersHorizontal,
    title: 'UI Filtering',
    subtitle: 'User Controls',
    color: 'from-indigo-500 to-indigo-600',
    description: 'Apply user-selected filters: price, platform, ratings',
    input: 'Ranked products + Filter parameters',
    output: 'Filtered product subset',
    code: `def apply_filters(products, filters):
    result = products
    if filters.get('min_price'):
        result = [p for p in result 
                  if p['price'] >= filters['min_price']]
    if filters.get('platforms'):
        result = [p for p in result 
                  if p['platform'] in filters['platforms']]
    return result`
  },
  {
    id: 9,
    icon: Layout,
    title: 'Results Display',
    subtitle: 'Final Output',
    color: 'from-rose-500 to-rose-600',
    description: 'Render sorted, filtered results in responsive UI',
    input: 'Filtered & ranked products',
    output: 'Interactive product grid with details',
    code: `def render_results(products):
    return render_template(
        'results.html',
        products=products,
        total=len(products),
        query=session['query']
    )`
  }
];

const StageCard = ({ 
  stage, 
  index, 
  isExpanded, 
  onToggle 
}: { 
  stage: typeof pipelineStages[0]; 
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
}) => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="relative"
    >
      {/* Connector Line */}
      {index < pipelineStages.length - 1 && (
        <div className="absolute left-1/2 -bottom-8 w-0.5 h-8 bg-gradient-to-b from-primary/50 to-transparent" />
      )}

      <motion.div
        onClick={onToggle}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={`pipeline-node cursor-pointer ${isExpanded ? 'ring-2 ring-primary' : ''}`}
      >
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stage.color} flex items-center justify-center shrink-0`}>
            <stage.icon className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-muted-foreground">Stage {stage.id}</span>
            </div>
            <h3 className="font-semibold text-foreground truncate">{stage.title}</h3>
            <p className="text-sm text-muted-foreground truncate">{stage.subtitle}</p>
          </div>
          <ChevronRight className={`w-5 h-5 text-muted-foreground transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
        </div>
      </motion.div>

      {/* Expanded Content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="mt-4 glass-card p-6 space-y-4">
              <p className="text-muted-foreground">{stage.description}</p>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <span className="text-xs font-mono text-primary uppercase tracking-wide">Input</span>
                  <div className="code-block text-xs">
                    <code>{stage.input}</code>
                  </div>
                </div>
                <div className="space-y-2">
                  <span className="text-xs font-mono text-accent uppercase tracking-wide">Output</span>
                  <div className="code-block text-xs">
                    <code>{stage.output}</code>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono text-muted-foreground uppercase tracking-wide">Implementation</span>
                <div className="code-block text-xs overflow-x-auto">
                  <pre><code className="text-green-400">{stage.code}</code></pre>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export const SystemArchitecture = () => {
  const [expandedStage, setExpandedStage] = useState<number | null>(null);
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="architecture" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />

      <div className="section-container relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            System Architecture
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="gradient-text">9-Stage Pipeline</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From user query to intelligent product recommendations - explore each stage of our NLP-powered pipeline
          </p>
        </motion.div>

        {/* Pipeline Flow */}
        <div className="max-w-2xl mx-auto space-y-8">
          {pipelineStages.map((stage, index) => (
            <StageCard
              key={stage.id}
              stage={stage}
              index={index}
              isExpanded={expandedStage === stage.id}
              onToggle={() => setExpandedStage(expandedStage === stage.id ? null : stage.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
