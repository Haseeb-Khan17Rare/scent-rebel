import { ShoppingBag, Search, User } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center h-20 px-10 border-b border-gray-100 bg-white sticky top-0 z-50">
      <div className="text-2xl font-black tracking-tighter">BLOOM<span className="text-red-600">.</span></div>
      <div className="hidden md:flex space-x-8 text-xs font-bold uppercase tracking-widest">
        <a href="#" className="hover:text-red-600 transition-colors">Home</a>
        <a href="#" className="hover:text-red-600 transition-colors">Shop</a>
        <a href="#" className="hover:text-red-600 transition-colors">Contact</a>
      </div>
      <div className="flex items-center space-x-5">
        <Search size={20} />
        <User size={20} />
        <div className="relative">
          <ShoppingBag size={20} />
          <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;