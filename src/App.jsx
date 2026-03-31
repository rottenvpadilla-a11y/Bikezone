import Navbar from "./components/Navbar";
import { useState } from "react";

const bikes = [
  {
    name: "Mountain Bike",
    image:
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Road Bike",
    image:
      "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Electric Bike",
    image:
      "https://images.unsplash.com/photo-1541625602330-2277a4c46182?auto=format&fit=crop&w=900&q=80",
  },
];

function App() {
  const [heroImage, setHeroImage] = useState("/bike-hero.jpg");

  return (
    <div className="bg-white text-stone-900">
      <Navbar />

      <main>
        <section
          id="home"
          className="relative flex min-h-[540px] items-center justify-center overflow-hidden px-6 pt-20 pb-10 sm:min-h-[620px]"
        >
          <img
            src={heroImage}
            alt="Bike at sunset"
            className="absolute inset-0 h-full w-full object-cover"
            onError={() =>
              setHeroImage(
                "https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=1800&q=80",
              )
            }
          />
          <div className="absolute inset-0 bg-black/30" />

          <div className="relative z-10 w-full max-w-5xl">
            <div className="mx-auto max-w-xl rounded-2xl bg-black/50 px-8 py-10 text-center text-white shadow-2xl backdrop-blur-sm">
              <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
                Ride the Future
              </h1>
              <p className="mt-4 text-sm text-white/85 sm:text-base">
                Explore premium bikes for every journey.
              </p>
            </div>
          </div>
        </section>

        <section id="about" className="px-6 py-20">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold">About Us</h2>
            <p className="mt-5 text-base leading-8 text-stone-600">
              We provide high-quality bikes designed for speed, comfort, and
              performance. Whether you are into mountain biking or city
              cruising, we have the perfect ride for you.
            </p>
          </div>
        </section>

        <section id="bikes" className="bg-stone-100 px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-center text-3xl font-bold">Our Bikes</h2>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {bikes.map((bike) => (
                <article
                  key={bike.name}
                  className="overflow-hidden rounded-2xl bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:-translate-y-1"
                >
                  <img
                    src={bike.image}
                    alt={bike.name}
                    className="h-64 w-full object-cover"
                  />
                  <div className="px-5 py-4">
                    <h3 className="text-lg font-semibold">{bike.name}</h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="px-6 py-20">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold">Contact Us</h2>
            <div className="mt-8 space-y-4 text-stone-600">
              <p className="flex items-center justify-center gap-3">
                <span className="text-stone-400">✉</span>
                <span>contact@bikezone.com</span>
              </p>
              <p className="flex items-center justify-center gap-3">
                <span className="text-stone-400">☎</span>
                <span>+63 912 345 6789</span>
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
