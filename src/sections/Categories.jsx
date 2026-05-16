const Categories = () => {
    const cats = [
      { name: "Floral", img: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=500" },
      { name: "Woody", img: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500" },
      { name: "Citrus", img: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=500" }
    ];
  
    return (
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {cats.map((cat) => (
            <div key={cat.name} className="relative h-64 group overflow-hidden cursor-pointer">
              <img src={cat.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt={cat.name} />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <h3 className="text-white font-black uppercase tracking-widest text-xl">{cat.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  };
  
  export default Categories;