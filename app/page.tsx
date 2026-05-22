import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Collections from "@/components/Collections";
import About from "@/components/About";
import Process from "@/components/Process";
import Press from "@/components/Press";
import Lookbook from "@/components/Lookbook";
import Stats from "@/components/Stats";
import Commission from "@/components/Commission";
import Footer from "@/components/Footer";
import BookingForm from "@/components/BookingForm";

export default function Home() {
  return (
    <main style={{ background: "#07070A", overflowX: "hidden" }}>
      <Nav />
      <Hero />
      <Manifesto />
      <Collections />
      <About />
      <Process />
      <Press />
      <Lookbook />
      <Stats />
      <Commission />
      <BookingForm />
      <Footer />
    </main>
  );
}
