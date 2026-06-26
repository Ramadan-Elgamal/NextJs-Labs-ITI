import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useSession } from 'next-auth/react';
import dbConnect from '@/lib/mongodb';
import Product from '@/models/Product';

export async function getStaticPaths() {
  await dbConnect();
  const products = await Product.find({}, '_id').lean();
  
  const paths = products.map((product) => ({
    params: { id: product._id.toString() },
  }));

  return { paths, fallback: 'blocking' }; 
}

export async function getStaticProps({ params }) {
  await dbConnect();
  const product = await Product.findById(params.id).lean();

  if (!product) return { notFound: true };

  return { 
    props: { product: JSON.parse(JSON.stringify(product)) },
    revalidate: 60, // ISR
  };
}

export default function ProductDetail({ product }) {
  const { data: session } = useSession();
  const router = useRouter();

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this product?')) {
      const res = await fetch(`/api/products/${product._id}`, { method: 'DELETE' });
      if (res.ok) {
        router.push('/');
      } else {
        alert('Failed to delete product.');
      }
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <Head>
        <title>{product.title}</title>
      </Head>
      <div className="flex justify-between items-center mb-8">
        <Link href="/" className="text-ink font-medium text-body-md hover:text-shade-60 transition-colors">
          &larr; Back to Home
        </Link>
        
        {session && (
          <div className="flex gap-4">
            <Link href={`/product/edit/${product._id}`} className="button-outline-on-light">
              Edit
            </Link>
            <button onClick={handleDelete} className="button-primary-pill">
              Delete
            </button>
          </div>
        )}
      </div>
      
      <div className="flex flex-col md:flex-row gap-8 mt-4">
        <div className="w-full md:w-1/2">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-96 object-cover rounded-lg border border-hairline-light shadow-[var(--shadow-level-3)]"
          />
        </div>
        <div className="flex-1">
          <h1 className="text-display-md text-ink mb-4">{product.title}</h1>
          <p className="text-heading-xl text-ink mb-6">${product.price}</p>
          <div className="bg-shade-30 text-ink text-eyebrow-cap px-sm py-xs rounded-pill inline-block mb-6">
            {product.category}
          </div>
          <p className="mb-4 text-shade-60 text-body-md">Rating: {product.rating}</p>
          <p className="text-shade-70 text-body-lg">{product.description}</p>
        </div>
      </div>
    </div>
  );
}