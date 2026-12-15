import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import ProductCard from '../../components/product/ProductCard';

export default function WishlistPage() {
  const { products, wishlist } = useStore();
  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="container-editorial py-12 pb-24">
      <div className="mb-8">
        <p className="eyebrow mb-1">Curated Favorites</p>
        <h1 className="font-serif text-3xl sm:text-5xl text-secondary">
          Your Wishlist ({savedProducts.length})
        </h1>
      </div>

      {savedProducts.length === 0 ? (
        <div className="bg-white border border-border p-14 text-center max-w-xl mx-auto">
          <Heart className="w-12 h-12 text-border mx-auto mb-4" />
          <h2 className="font-serif text-2xl text-secondary">Your wishlist is empty</h2>
          <p className="text-sm text-muted mt-2">
            Save your favorite Scandinavian furniture pieces to revisit finishes and compare dimensions.
          </p>
          <Link to="/shop" className="btn-primary mt-6 text-xs uppercase tracking-widest">
            Explore Collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

