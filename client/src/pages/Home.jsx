import HeroBanner from "../components/Home/HeroBanner";
import CategoryCards from "../components/Home/CategoryCards";
import ProductRow from "../components/Home/ProductRow";

const Home = () => {
  return (
    <div>
      <HeroBanner />
      <CategoryCards />
      <ProductRow title="🔥 Best Sellers" category="bestSellers" />
      <ProductRow title="🥦 Fresh Fruits & Vegetables" category="fruits" />
      <ProductRow title="🥛 Dairy & Breakfast" category="dairy" />
    </div>
  );
};

export default Home;