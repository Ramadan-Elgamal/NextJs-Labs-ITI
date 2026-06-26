import ProductForm from '@/components/ProductForm';

export default function CreateProduct() {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="font-display font-weight-display-thin text-display-md mb-xl">Add New Product</h1>
      <ProductForm />
    </div>
  );
}