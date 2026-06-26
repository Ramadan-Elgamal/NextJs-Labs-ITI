import dbConnect from '@/lib/mongodb';
import Product from '@/models/Product';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function ProductDetail({ params }) {
  await dbConnect();
  
  const { id } = await params;
  
  // Fetch the specific product directly from the database
  const productDoc = await Product.findById(id).lean();
  
  if (!productDoc) {
    notFound();
  }

  const product = {
    ...productDoc,
    _id: productDoc._id.toString(),
  };

  return (
    <div className="max-w-4xl mx-auto text-ink">
      <div className="flex justify-between items-center mb-xl">
        <Link href="/" className="text-body-strong hover:text-shade-60 transition-colors">
          &larr; Back to Dashboard
        </Link>
        <Link href={`/edit/${product._id}`} className="button-outline-on-light">
          Edit Product
        </Link>
      </div>
      
      <div className="card-pricing flex-row gap-xl mt-md">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full md:w-1/2 h-96 object-cover rounded-lg"
        />
        <div className="flex-1 flex flex-col">
          <h1 className="font-display font-weight-display-thin text-display-lg leading-tight mb-md">{product.title}</h1>
          <p className="font-display font-weight-display-thin text-display-md mb-md">${product.price}</p>
          <div className="mb-lg">
            <span className="bg-aloe-10 text-ink text-eyebrow-cap tracking-eyebrow-cap px-md py-xs rounded-pill uppercase inline-block">
              {product.category}
            </span>
          </div>
          <p className="text-body-md text-shade-60 mb-xl font-body-strong">Rating: {product.rating} / 5</p>
          <p className="text-body-lg text-ink pt-xl border-t border-hairline-light">
            {product.description}
          </p>
        </div>
      </div>
    </div>
  );
}