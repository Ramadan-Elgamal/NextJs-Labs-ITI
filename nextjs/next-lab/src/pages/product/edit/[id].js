import ProductForm from '@/components/ProductForm';
import { useSession } from 'next-auth/react';
import dbConnect from '@/lib/mongodb';
import Product from '@/models/Product';

export async function getServerSideProps({ params }) {
  await dbConnect();
  const product = await Product.findById(params.id).lean();
  
  if (!product) return { notFound: true };

  return {
    props: {
      product: JSON.parse(JSON.stringify(product)),
    },
  };
}

export default function EditProduct({ product }) {
  const { status } = useSession({ required: true });

  if (status === "loading") return <p className="text-center mt-8">Loading...</p>;

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h1 className="text-display-md text-ink mb-6">Edit Product</h1>
      <ProductForm initialData={product} />
    </div>
  );
}