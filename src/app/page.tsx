import Hero from "@/components/Hero";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import Marquee from "@/components/Marquee";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee
        words={["Design", "Create", "Innovate", "Inspire", "Build", "Imagine", "Explore", "Transform"]}
        speed={25}
      />
      <About />
      <Marquee
        words={["Graphic Design", "UI/UX", "3D Art", "Motion Graphics", "Typography", "Branding", "Photography", "Illustration"]}
        speed={30}
      />
      <Gallery />
    </>
  );
}
