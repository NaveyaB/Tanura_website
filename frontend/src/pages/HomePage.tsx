import Hero from "../components/Hero";
import ShopByCategory from "../components/ShopByCategory";
import CustomCakeShowcase from "../components/CustomCakeShowcase";
import BestSellers from "../components/BestSellers";
import WhyTanura from "../components/WhyTanura";
import SeasonalCollections from "../components/SeasonalCollections";
import Testimonials from "../components/Testimonials";
import InstagramGallery from "../components/InstagramGallery";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <ShopByCategory />
      <BestSellers />
      <CustomCakeShowcase />
      <WhyTanura />
      <SeasonalCollections />
      <Testimonials />
      <InstagramGallery />
      <Footer />
      
    </>
  );
}

export default Home;