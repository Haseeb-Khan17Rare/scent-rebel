import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Features from './sections/Features';    // New
import Categories from './sections/Categories'; // New
import ProductGrid from './sections/ProductGrid';
import Newsletter from './sections/Newsletter'; // New
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Features /> 
        <Categories />
        <ProductGrid />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
export default App;