import Image from "next/image";
import ImageSlider from "./components/ImageSlider/page";
import AboutUsSection from "./components/AboutUsHome";
import OurServices from "./components/OurServices";
import OurPartners from "./components/OurPartners";
import NewsPage from "./components/NewsCard";

export default function Home() {
  return (
  <div>
    <ImageSlider/>

    <AboutUsSection/>

    <OurServices/>

      <OurPartners showTitle={true} fullPage={false} />
      {/* <NewsPage/> */}
    <h2>
      my nname is uthpala
    </h2>
  </div>
  );
}
