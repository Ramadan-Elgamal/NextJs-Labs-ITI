import { useState } from 'react';
import { useRouter } from 'next/router';

export default function ProductForm({ initialData }) {
  const router = useRouter();
  const isEdit = !!initialData;
  
  const [formData, setFormData] = useState(initialData || {
    title: '',
    description: '',
    price: '',
    rating: 0,
    category: '',
    thumbnail: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const url = isEdit ? `/api/products/${initialData._id}` : '/api/products';
    const method = isEdit ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        router.push('/');
      } else {
        alert('Failed to save product. Make sure you are logged in.');
        setLoading(false);
      }
    } catch (error) {
      alert('An error occurred.');
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <input type="text" name="title" value={formData.title} onChange={handleChange} placeholder="Title" required className="text-input" />
      <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Description" required className="text-input h-32 resize-y"></textarea>
      <div className="flex gap-4">
        <input type="number" name="price" value={formData.price} onChange={handleChange} placeholder="Price" required className="text-input flex-1" />
        <input type="number" name="rating" value={formData.rating} onChange={handleChange} placeholder="Rating (0-5)" step="0.1" required className="text-input flex-1" />
      </div>
      <input type="text" name="category" value={formData.category} onChange={handleChange} placeholder="Category" required className="text-input" />
      <input type="url" name="thumbnail" value={formData.thumbnail} onChange={handleChange} placeholder="Image URL" required className="text-input" />
      
      <button type="submit" disabled={loading} className="button-primary-pill mt-4 disabled:opacity-50 disabled:cursor-not-allowed">
        {loading ? 'Saving...' : isEdit ? 'Update Product' : 'Create Product'}
      </button>
    </form>
  );
}