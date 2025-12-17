import ChooseUs from "@/components/ChooseUs";
import Expricences from "@/components/Experience";
import Hero from "@/components/Hero";
import Materials from "@/components/Materials";
import Products from "@/components/Products";
import Testimonials from "@/components/Testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ChooseUs />
      <Products headline="Best Selling Product" />
      <Expricences />
      <Materials />
      <Testimonials />
    </>
  );
}
