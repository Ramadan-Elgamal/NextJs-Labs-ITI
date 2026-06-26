'use client';

import { useActionState } from 'react';
import { saveProduct } from '@/actions/product';

export default function ProductForm({ initialData = null }) {
  // useActionState returns [currentState, dispatchFunction, isPending]
  const [state, formAction, isPending] = useActionState(saveProduct, null);

  const isEdit = !!initialData;

  return (
    <form action={formAction} className="flex flex-col gap-md text-ink">
      {/* If editing, pass the ID secretly to the Server Action */}
      {isEdit && <input type="hidden" name="id" value={initialData._id} />}
      
      <input type="text" name="title" defaultValue={initialData?.title} placeholder="Title" required className="text-input" />
      <textarea name="description" defaultValue={initialData?.description} placeholder="Description" required className="text-input min-h-[128px]"></textarea>
      
      <div className="flex gap-md">
        <input type="number" name="price" defaultValue={initialData?.price} placeholder="Price" required className="text-input flex-1" />
        <input type="number" name="rating" defaultValue={initialData?.rating} placeholder="Rating (0-5)" step="0.1" required className="text-input flex-1" />
      </div>
      
      <input type="text" name="category" defaultValue={initialData?.category} placeholder="Category" required className="text-input" />
      <input type="url" name="thumbnail" defaultValue={initialData?.thumbnail} placeholder="Image URL" required className="text-input" />
      
      {state?.message && (
        <p className="text-red-600 bg-red-100 p-sm rounded-md text-body-md">{state.message}</p>
      )}

      <button 
        type="submit" 
        disabled={isPending} 
        className="button-primary-pill mt-lg self-start disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isPending ? 'Saving...' : isEdit ? 'Update Product' : 'Create Product'}
      </button>
    </form>
  );
}