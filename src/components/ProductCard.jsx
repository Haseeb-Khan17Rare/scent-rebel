const ProductCard = ({ product }) => {
    return (
      <div className="group cursor-pointer">
        <div className="relative overflow-hidden bg-gray-100 aspect-[3/4]">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
          <button className="absolute bottom-0 w-full bg-red-600 text-white py-3 translate-y-full group-hover:translate-y-0 transition-all font-bold text-xs uppercase">
            Quick Add
          </button>
        </div>
        <div className="mt-4 text-center">
          <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">{product.category}</p>
          <h3 className="text-sm font-semibold mt-1 uppercase">{product.name}</h3>
          <p className="text-red-600 font-bold mt-1">${product.price}</p>
        </div>
      </div>
    );
  };
  
  export default ProductCard;