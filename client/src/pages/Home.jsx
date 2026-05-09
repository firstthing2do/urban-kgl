import Navbar from "../components/layout/Navbar";
import Hero from "../components/sections/Hero";
import Journey from "../components/sections/Journey";
import Problem from "../components/sections/Problem";
import Solution from "../components/sections/Solution";
import Prototype from "../components/sections/Prototype";
// import Reflection from "../components/sections/Reflection";
// import Conclusion from "../components/sections/Conclusion";
import Footer from "../components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <Journey />

      <Problem />

      <Solution />

       <Prototype />

      {/* <Reflection />

      <Conclusion />   */}

      <Footer />
    </>
  );
}