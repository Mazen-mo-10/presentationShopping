import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Copy, Check, Code2 } from 'lucide-react';

const codeSnippets = [
  {
    id: 'tfidf',
    title: 'TF-IDF Vectorization',
    language: 'python',
    code: `from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

def calculate_relevance_scores(query, product_titles):
    """
    Calculate relevance scores using TF-IDF and Cosine Similarity
    
    Args:
        query: User's search query
        product_titles: List of product title strings
    
    Returns:
        List of (title, score) tuples sorted by relevance
    """
    # Initialize TF-IDF Vectorizer
    vectorizer = TfidfVectorizer(
        lowercase=True,
        stop_words='english',
        ngram_range=(1, 2)  # Unigrams and bigrams
    )
    
    # Create TF-IDF matrix
    documents = [query] + product_titles
    tfidf_matrix = vectorizer.fit_transform(documents)
    
    # Calculate cosine similarity between query and all products
    query_vector = tfidf_matrix[0:1]
    product_vectors = tfidf_matrix[1:]
    similarities = cosine_similarity(query_vector, product_vectors)[0]
    
    # Sort by similarity score (descending)
    scored_products = list(zip(product_titles, similarities))
    return sorted(scored_products, key=lambda x: x[1], reverse=True)`,
  },
  {
    id: 'scraping',
    title: 'Multi-Platform Scraping',
    language: 'python',
    code: `import asyncio
from bs4 import BeautifulSoup
import aiohttp

class ProductScraper:
    PLATFORMS = {
        'amazon': 'https://www.amazon.eg/s?k={}',
        'noon': 'https://www.noon.com/egypt-en/search/?q={}',
        'jumia': 'https://www.jumia.com.eg/catalog/?q={}'
    }
    
    async def scrape_platform(self, session, platform, query):
        """Scrape products from a single platform"""
        url = self.PLATFORMS[platform].format(query)
        
        async with session.get(url, headers=self.headers) as response:
            html = await response.text()
            soup = BeautifulSoup(html, 'html.parser')
            
            products = []
            for item in soup.select(self.selectors[platform]):
                products.append({
                    'title': self.extract_title(item, platform),
                    'price': self.extract_price(item, platform),
                    'image': self.extract_image(item, platform),
                    'platform': platform
                })
            return products
    
    async def scrape_all(self, query):
        """Scrape all platforms concurrently"""
        async with aiohttp.ClientSession() as session:
            tasks = [
                self.scrape_platform(session, platform, query)
                for platform in self.PLATFORMS
            ]
            results = await asyncio.gather(*tasks)
            return [item for sublist in results for item in sublist]`,
  },
  {
    id: 'preprocessing',
    title: 'Text Preprocessing',
    language: 'python',
    code: `from nltk.tokenize import word_tokenize
from nltk.corpus import stopwords
from langdetect import detect
import re

class TextPreprocessor:
    def __init__(self):
        self.stopwords_en = set(stopwords.words('english'))
        self.stopwords_ar = set(stopwords.words('arabic'))
    
    def detect_language(self, text):
        """Detect if text is Arabic or English"""
        try:
            lang = detect(text)
            return 'ar' if lang == 'ar' else 'en'
        except:
            return 'en'
    
    def preprocess(self, text):
        """
        Full preprocessing pipeline:
        1. Lowercase conversion
        2. Special character removal
        3. Tokenization
        4. Stopword removal
        """
        # Detect language
        lang = self.detect_language(text)
        stop_words = self.stopwords_ar if lang == 'ar' else self.stopwords_en
        
        # Clean text
        text = text.lower()
        text = re.sub(r'[^\\w\\s\\u0600-\\u06FF]', ' ', text)
        
        # Tokenize
        tokens = word_tokenize(text)
        
        # Remove stopwords and short tokens
        tokens = [t for t in tokens if t not in stop_words and len(t) > 1]
        
        return tokens, lang`,
  },
  {
    id: 'ranking',
    title: 'Product Ranking Algorithm',
    language: 'python',
    code: `class ProductRanker:
    def __init__(self):
        self.weights = {
            'tfidf_similarity': 0.4,
            'price_score': 0.2,
            'title_match': 0.25,
            'platform_trust': 0.15
        }
    
    def calculate_composite_score(self, product, query_tokens, tfidf_score):
        """
        Calculate weighted composite score for ranking
        """
        scores = {}
        
        # TF-IDF similarity score (0-1)
        scores['tfidf_similarity'] = tfidf_score
        
        # Direct title match bonus
        title_tokens = set(product['title'].lower().split())
        match_ratio = len(set(query_tokens) & title_tokens) / len(query_tokens)
        scores['title_match'] = match_ratio
        
        # Platform trust score
        platform_scores = {'amazon': 0.9, 'noon': 0.85, 'jumia': 0.8}
        scores['platform_trust'] = platform_scores.get(product['platform'], 0.7)
        
        # Price competitiveness (normalized)
        scores['price_score'] = self.normalize_price(product['price'])
        
        # Calculate weighted sum
        final_score = sum(
            scores[key] * self.weights[key] 
            for key in self.weights
        )
        
        return final_score, scores`,
  },
];

export const CodeSnippets = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const [activeSnippet, setActiveSnippet] = useState(codeSnippets[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyToClipboard = async (code: string, id: string) => {
    await navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const activeCode = codeSnippets.find(s => s.id === activeSnippet);

  return (
    <div ref={ref} className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="glass-card overflow-hidden"
      >
        {/* Tab Headers */}
        <div className="flex flex-wrap border-b border-border bg-secondary/30">
          {codeSnippets.map((snippet, index) => (
            <motion.button
              key={snippet.id}
              initial={{ opacity: 0, y: -10 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + index * 0.1, duration: 0.4 }}
              onClick={() => setActiveSnippet(snippet.id)}
              className={`px-4 py-3 text-sm font-medium transition-all relative ${
                activeSnippet === snippet.id
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <span className="flex items-center gap-2">
                <Code2 className="w-4 h-4" />
                {snippet.title}
              </span>
              {activeSnippet === snippet.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* Code Display */}
        <AnimatePresence mode="wait">
          {activeCode && (
            <motion.div
              key={activeCode.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              {/* Copy Button */}
              <button
                onClick={() => copyToClipboard(activeCode.code, activeCode.id)}
                className="absolute top-4 right-4 p-2 rounded-lg bg-secondary/80 hover:bg-secondary transition-colors z-10"
              >
                {copiedId === activeCode.id ? (
                  <Check className="w-4 h-4 text-green-500" />
                ) : (
                  <Copy className="w-4 h-4 text-muted-foreground" />
                )}
              </button>

              {/* Language Badge */}
              <div className="absolute top-4 left-4 px-2 py-1 rounded text-xs font-mono bg-primary/20 text-primary">
                {activeCode.language}
              </div>

              {/* Code Block */}
              <div className="p-6 pt-14 overflow-x-auto max-h-[500px] overflow-y-auto">
                <pre className="text-sm">
                  <code className="text-green-400 font-mono whitespace-pre">
                    {activeCode.code}
                  </code>
                </pre>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={isVisible ? { opacity: 1 } : {}}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="text-center text-sm text-muted-foreground"
      >
        💡 Click on tabs to explore different code implementations
      </motion.div>
    </div>
  );
};
