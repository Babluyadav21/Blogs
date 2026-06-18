import Navbar from "../components/Navbar";
import Newsletter from "../components/Newsletter";
// import Footer from "../components/Footer";

export default function NewsletterPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 max-w-7xl mx-auto px-4">
        <Newsletter />
      </main>
      {/* <Footer /> */}
    </>
  );
}