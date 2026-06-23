
import { Hero } from "../Hero";
import { Story } from "../Story";
import { Services } from "../Services";
import { Disciplines } from "../Disciplines";
import { Work } from "../Work";
import { Testimonials } from "../Testimonials";
import BlogSection from "../BlogSection";
import { Faq } from "../Faq";
import { Impact } from "../Impact";
import { Cta } from "../Cta";
import { Cursor } from "../cursor";
import { Footer } from "../footer";
import { Nav } from "../Nav";
import { Loader } from "../Loader";





const HomePage = () => {
  return (
    <>
      <Loader />
      <Cursor />
      <Nav />

      <main className="overflow-clip">
        <Hero />
        <Story />
        <Services />
        <Disciplines />
        <Work />
        <Impact />
        <Testimonials />
        <BlogSection />
        <Faq />
        <Cta />
      </main>

      <Footer />
    </>
  );
};

export default HomePage;