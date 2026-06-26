import { useState, useTransition, useDeferredValue, useMemo } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import dbConnect from '@/lib/mongodb';
import Product from '@/models/Product';

// ISR Configuration
export async function getStaticProps() {
  await dbConnect();
  
  const docs = await Product.find({}).lean();
  
  const products = docs.map(doc => ({
    ...doc,
    _id: doc._id.toString(),
  }));

  const categories = [...new Set(products.map(p => p.category))];

  return {
    props: {
      products,
      categories,
    },
    revalidate: 60,
  };
}

export default function Home({ products, categories }) {
  const { data: session } = useSession();

  const [searchTerm, setSearchTerm] = useState('');
  const deferredSearchTerm = useDeferredValue(searchTerm);

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeCategory, setActiveCategory] = useState('all');
  const [isPending, startTransition] = useTransition();

  const [sortOption, setSortOption] = useState('default');

  const handleCategoryChange = (e) => {
    const val = e.target.value;
    setSelectedCategory(val);
    startTransition(() => {
      setActiveCategory(val);
    });
  };

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];

    if (activeCategory !== 'all') {
      result = result.filter((p) => p.category === activeCategory);
    }

    if (deferredSearchTerm) {
      const lowerSearch = deferredSearchTerm.toLowerCase();
      result = result.filter((p) =>
        p.title.toLowerCase().includes(lowerSearch)
      );
    }

    if (sortOption === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOption === 'rate-desc') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, activeCategory, deferredSearchTerm, sortOption]);

  const displayedProducts = session 
    ? filteredAndSortedProducts 
    : filteredAndSortedProducts.slice(0, 4);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-display-lg text-ink">Product Catalog</h1>
        {session && (
          <Link href="/product/manage" className="button-primary-pill">
            + Add New Product
          </Link>
        )}
      </div>

      <div className="mb-8 flex flex-col md:flex-row gap-4">
        <input
          type="text"
          placeholder="Search by name"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="text-input flex-1"
        />
        <select
          value={selectedCategory}
          onChange={handleCategoryChange}
          className="text-input flex-1"
        >
          <option value="all">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="text-input flex-1"
        >
          <option value="default">Sort Options</option>
          <option value="price-asc">Price Low to High</option>
          <option value="price-desc">Price High to Low</option>
          <option value="rate-desc">Rate Highest First</option>
        </select>
      </div>

      {isPending && <p className="mb-4 text-body-md text-shade-50">Updating...</p>}
      
      {!session && products.length > 0 && (
        <div className="bg-pistachio-10 border-l-4 border-aloe-10 text-ink p-4 mb-6 rounded-md text-body-md">
          You are viewing as a guest. Sign in to view the full catalog and manage inventory.
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {displayedProducts.map((product) => (
          <Link href={`/product/${product._id}`} key={product._id} className="block h-full">
            <div className="card-pricing hover:-translate-y-1 transition-transform relative h-full">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-48 object-cover mb-4 rounded-sm"
              />
              <h2 className="text-heading-lg mb-2 truncate text-ink">{product.title}</h2>
              <div className="flex justify-between text-shade-60 mb-4 text-body-md">
                <span className="text-body-strong text-ink">${product.price}</span>
                <span>Rate: {product.rating}</span>
              </div>
              <span className="bg-shade-30 text-ink text-eyebrow-cap px-sm py-xs rounded-pill inline-block w-max mt-auto">
                {product.category}
              </span>
            </div>
          </Link>
        ))}
      </div>

      {displayedProducts.length === 0 && (
        <p className="text-center text-shade-50 mt-8 text-body-md">No products found. Add some to get started.</p>
      )}
    </div>
  );
}