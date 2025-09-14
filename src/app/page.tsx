import Hero from "@/components/Hero";
import Categories from '../components/Categories';
import FeaturedProducts from "@/components/FeaturedProducts";
// import Header from"@/components/Header";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <Hero/>
         <Categories />
         <FeaturedProducts/>
         
    </main>
    
  );
}
