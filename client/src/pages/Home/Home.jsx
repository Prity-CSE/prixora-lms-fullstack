import Hero from "./sections/Hero";
import TrustedBy from "./sections/TrustedBy";
import Categories from "./sections/Categories";
import FeaturedCourses from "./sections/FeaturedCourses";
import WhyChoose from "./sections/WhyChoose";
import Testimonials from "./sections/Testimonials";
import FAQ from "./sections/FAQ";
import CTA from "./sections/CTA";
import Footer from "./sections/Footer";

const Home = () => {
  return (
    <>
      <Hero />
      <TrustedBy />
      <Categories />
      <FeaturedCourses />
      <WhyChoose />
       <Testimonials />
       <FAQ />
        <CTA />
        <Footer />
    </>
  );
};

export default Home;