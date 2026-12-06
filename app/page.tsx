import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Products from "./components/Products";
import Testimonials from "./components/Testimonials";
import HowToOrder from "./components/HowToOrder";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Products />
        <Testimonials />
        <HowToOrder />
      </main>
      <Footer />
    </>
  );
}
