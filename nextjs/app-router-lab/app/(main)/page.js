import dbConnect from '@/lib/mongodb';
import Product from '@/models/Product';
import Link from 'next/link';
import { deleteProduct } from '@/actions/product';

// Notice this is an async function! 
export default async function Home() {
  await dbConnect();
  
  // Fetch directly from the database
  const docs = await Product.find({}).lean();
  
  // Convert _id to string to pass safely to the UI
  const products = docs.map(doc => ({
    ...doc,
    _id: doc._id.toString(),
  }));

  return (
    <div className="w-full text-ink">
      <div className="flex justify-between items-center mb-huge">
        <h1 className="font-display font-weight-display-thin text-display-md tracking-normal">Product Dashboard</h1>
        <Link href="/manage" className="button-primary-pill">
          + Add New Product
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-xl">
        {products.length === 0 ? (
          <p className="col-span-full text-center text-shade-50 mt-xl text-body-lg">No products found. Add some!</p>
        ) : (
          products.map((product) => (
            <div key={product._id} className="card-pricing group relative">
              <Link href={`/products/${product._id}`} className="block">
                <img 
                  src={product.thumbnail} 
                  alt={product.title} 
                  className="w-full h-[200px] object-cover mb-lg rounded-lg hover:opacity-90 transition-opacity" 
                />
              </Link>
              <div className="flex flex-col flex-1">
                <Link href={`/products/${product._id}`} className="block">
                  <h2 className="font-body text-heading-xl font-body-strong tracking-heading-xl mb-sm truncate hover:text-shade-60 transition-colors">{product.title}</h2>
                </Link>
                <div className="flex justify-between items-baseline mb-lg">
                  <span className="font-display font-weight-display-thin text-display-md">${product.price}</span>
                  <span className="text-body-md text-shade-60">Rate: {product.rating}</span>
                </div>
                <div className="mt-auto flex justify-between items-center">
                  <span className="bg-aloe-10 text-ink text-eyebrow-cap tracking-eyebrow-cap px-md py-xs rounded-pill uppercase">
                    {product.category}
                  </span>
                  <div className="flex gap-md items-center">
                    <form action={deleteProduct.bind(null, product._id)}>
                      <button type="submit" className="text-body-strong text-red-600 hover:text-red-800 transition-colors underline decoration-1 underline-offset-4">
                        Delete
                      </button>
                    </form>
                    <Link href={`/edit/${product._id}`} className="text-body-strong text-ink hover:text-shade-60 underline decoration-1 underline-offset-4">
                      Edit
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}