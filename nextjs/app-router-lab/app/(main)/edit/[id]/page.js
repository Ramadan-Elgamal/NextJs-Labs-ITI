import ProductForm from '@/components/ProductForm';
import dbConnect from '@/lib/mongodb';
import Product from '@/models/Product';
import { notFound } from 'next/navigation';

export default async function EditProduct({ params }) {
  await dbConnect();
  
  const { id } = await params;
  
  const productDoc = await Product.findById(id).lean();
  
  if (!productDoc) {
    notFound();
  }

  // Convert Object ID to string for the Client Component
  const product = {
    ...productDoc,
    _id: productDoc._id.toString(),
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="font-display font-weight-display-thin text-display-md mb-xl">Edit Product</h1>
      <ProductForm initialData={product} />
    </div>
  );
}