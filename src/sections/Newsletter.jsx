const Newsletter = () => {
    return (
      <section className="bg-gray-900 py-20 px-6 text-center text-white">
        <h2 className="text-3xl font-black uppercase tracking-tighter mb-4">Join the Club</h2>
        <p className="text-gray-400 text-sm mb-8 uppercase tracking-widest">Get 10% off your first luxury bottle</p>
        <div className="max-w-md mx-auto flex">
          <input 
            type="email" 
            placeholder="ENTER YOUR EMAIL" 
            className="flex-1 bg-transparent border-b border-white py-2 focus:outline-none text-xs"
          />
          <button className="ml-4 font-bold text-xs uppercase tracking-widest hover:text-red-600 transition-colors">
            Subscribe
          </button>
        </div>
      </section>
    );
  };
  
  export default Newsletter;