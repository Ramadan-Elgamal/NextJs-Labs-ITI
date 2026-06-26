'use server';

import dbConnect from '@/lib/mongodb';
import Product from '@/models/Product';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

export async function saveProduct(prevState, formData) {
  await dbConnect();
  
  // Extract the hidden ID field to determine if this is an Edit or Create
  const id = formData.get('id');
  
  const productData = {
    title: formData.get('title'),
    description: formData.get('description'),
    price: Number(formData.get('price')),
    rating: Number(formData.get('rating') || 0),
    category: formData.get('category'),
    thumbnail: formData.get('thumbnail'),
  };

  try {
    if (id) {
      await Product.findByIdAndUpdate(id, productData);
    } else {
      await Product.create(productData);
    }
  } catch (error) {
    return { message: 'Failed to save product. Please check your inputs.' };
  }

// Clear the Next.js cache for the homepage so the new data shows up immediately
  revalidatePath('/');
  redirect('/');
}

export async function deleteProduct(id) {
  await dbConnect();
  try {
    await Product.findByIdAndDelete(id);
    revalidatePath('/');
  } catch (error) {
    console.error('Failed to delete product:', error);
    throw new Error('Failed to delete product.');
  }
}