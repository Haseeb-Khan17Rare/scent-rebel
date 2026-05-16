const Features = () => {
    const points = [
      { title: "Global Shipping", desc: "Available in 50+ countries" },
      { title: "Sustainable", desc: "100% Vegan & Cruelty-Free" },
      { title: "Sample First", desc: "Free testers with every order" }
    ];
  
    return (
      <section className="border-y border-gray-100 py-10 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {points.map((p, i) => (
            <div key={i} className="text-center border-r last:border-0 border-gray-100 px-4">
              <h4 className="text-[10px] font-black uppercase tracking-[3px] text-gray-900">{p.title}</h4>
              <p className="text-[10px] text-gray-400 uppercase mt-1">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>
    );
  };
  
  export default Features;