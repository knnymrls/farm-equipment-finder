import OpenAI from 'openai';
import Papa from 'papaparse';
import fs from 'fs';
import path from 'path';

export interface Product {
  product_name: string;
  category: string;
  brand: string;
  price: string;
  hours: string;
  year: string;
  condition: string;
  description: string;
  dealer_name: string;
  dealer_phone: string;
  dealer_email: string;
  dealer_location: string;
}

export interface ProductWithEmbedding extends Product {
  embedding: number[];
  searchText: string;
}

let vectorStore: ProductWithEmbedding[] = [];
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
});

// Create searchable text from product
function createSearchText(product: Product): string {
  return `${product.product_name} ${product.category} ${product.brand} ${product.description} ${product.condition} ${product.year} $${product.price} ${product.dealer_name} ${product.dealer_location}`;
}

// Calculate cosine similarity between two vectors
function cosineSimilarity(a: number[], b: number[]): number {
  const dotProduct = a.reduce((sum, val, i) => sum + val * b[i], 0);
  const magnitudeA = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0));
  const magnitudeB = Math.sqrt(b.reduce((sum, val) => sum + val * val, 0));
  return dotProduct / (magnitudeA * magnitudeB);
}

// Load all CSV files and create embeddings
export async function initializeVectorStore() {
  if (vectorStore.length > 0) {
    return; // Already initialized
  }

  const dealersDir = path.join(process.cwd(), 'data', 'dealers');
  const files = fs.readdirSync(dealersDir).filter(f => f.endsWith('.csv'));

  const allProducts: Product[] = [];

  // Load all CSV files
  for (const file of files) {
    const csvPath = path.join(dealersDir, file);
    const csvContent = fs.readFileSync(csvPath, 'utf-8');

    const result = Papa.parse<Product>(csvContent, {
      header: true,
      skipEmptyLines: true,
    });

    allProducts.push(...result.data);
  }

  console.log(`Loaded ${allProducts.length} products from ${files.length} dealers`);

  // Create embeddings for all products
  const productsWithEmbeddings: ProductWithEmbedding[] = [];

  for (const product of allProducts) {
    const searchText = createSearchText(product);

    try {
      const embeddingResponse = await openai.embeddings.create({
        model: 'text-embedding-3-small',
        input: searchText,
      });

      productsWithEmbeddings.push({
        ...product,
        searchText,
        embedding: embeddingResponse.data[0].embedding,
      });
    } catch (error) {
      console.error('Error creating embedding:', error);
    }
  }

  vectorStore = productsWithEmbeddings;
  console.log(`Vector store initialized with ${vectorStore.length} products`);
}

// Search for products using semantic search
export async function searchProducts(query: string, limit: number = 5): Promise<ProductWithEmbedding[]> {
  if (vectorStore.length === 0) {
    await initializeVectorStore();
  }

  // Create embedding for the query
  const queryEmbeddingResponse = await openai.embeddings.create({
    model: 'text-embedding-3-small',
    input: query,
  });

  const queryEmbedding = queryEmbeddingResponse.data[0].embedding;

  // Calculate similarities
  const productsWithScores = vectorStore.map(product => ({
    product,
    similarity: cosineSimilarity(queryEmbedding, product.embedding),
  }));

  // Sort by similarity and return top results
  const results = productsWithScores
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, limit)
    .map(item => item.product);

  return results;
}

export async function getOpenAIClient() {
  return openai;
}
