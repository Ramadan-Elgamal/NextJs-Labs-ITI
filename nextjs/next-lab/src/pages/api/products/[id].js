import dbConnect from '../../../lib/mongodb';
import Product from '../../../models/Product';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../auth/[...nextauth]';

export default async function handler(req, res) {
  const { id } = req.query;
  await dbConnect();
  const session = await getServerSession(req, res, authOptions);

  if (req.method === 'GET') {
    try {
      const product = await Product.findById(id);
      if (!product) return res.status(404).json({ error: 'Product not found' });
      return res.status(200).json(product);
    } catch (error) {
      return res.status(500).json({ error: 'Failed to fetch product' });
    }
  }

  // Both PUT and DELETE require authentication
  if (!session) {
    return res.status(401).json({ error: 'Unauthorized. You must be logged in.' });
  }

  if (req.method === 'PUT') {
    try {
      const product = await Product.findByIdAndUpdate(id, req.body, {
        new: true,
        runValidators: true,
      });
      if (!product) return res.status(404).json({ error: 'Product not found' });
      return res.status(200).json(product);
    } catch (error) {
      return res.status(400).json({ error: 'Failed to update product' });
    }
  }

  if (req.method === 'DELETE') {
    try {
      const deletedProduct = await Product.deleteOne({ _id: id });
      if (!deletedProduct.deletedCount) return res.status(404).json({ error: 'Product not found' });
      return res.status(200).json({ message: 'Deleted successfully' });
    } catch (error) {
      return res.status(400).json({ error: 'Failed to delete product' });
    }
  }

  res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
  return res.status(405).end(`Method ${req.method} Not Allowed`);
}