import ProductForm from '@/components/ProductForm';
import { useSession } from 'next-auth/react';

export default function ManageProduct() {
  // required: true forces NextAuth to redirect to login if there is no session
  const { status } = useSession({ required: true });

  if (status === "loading") return <p className="text-center mt-8">Loading...</p>;

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h1 className="text-display-md text-ink mb-6">Add New Product</h1>
      <ProductForm />
    </div>
  );
}