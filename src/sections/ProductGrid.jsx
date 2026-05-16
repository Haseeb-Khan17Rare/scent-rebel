import { products } from '../data/products.jsx';
import ProductCard from '../components/ProductCard.jsx';

const ProductGrid = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-black uppercase italic">New Arrivals</h2>
        <div className="w-16 h-1 bg-red-600 mx-auto mt-2"></div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;