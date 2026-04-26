import Footer1 from "@/components/footer/Footer1";

import Header3 from "@/components/headers/Header3";
import Hero from "@/components/homes/home-4/Hero";
import CoverFlowSlider from "@/components/homes/home-4/CoverFlowSlider";
import Categories from "@/components/homes/common/Categories";
import BestSelling from "@/components/homes/home-4/BestSelling";
import Collections from "@/components/homes/common/Collections";
import Process from "@/components/homes/common/Process";
import Featured from "@/components/homes/common/Featured";

import Partners from "@/components/common/Partners";

export const metadata = {
  title: "Home 4 || Digital Store | Premium Digital Products Marketplace",
};
export default function HomePag4() {
  return (
    <>
      <Header3 />
      <main>
        <Hero />
        <CoverFlowSlider />
        <Categories />
        <BestSelling />
        <Collections />
        <Featured />
        <Process />
        <Partners />
      </main>
      <Footer1 />
    </>
  );
}
