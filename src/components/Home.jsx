import { color, motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import herovideo from "../assets/hero-img.mp4";
import ownerimg from "../assets/owner.jpeg";

function Home() {
  const [products, setProducts] = useState([]);
  const sliderRef = useRef(null);

  useEffect(() => {
    fetch("https://reginart-bacend-production.up.railway.app/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data || []))
      .catch(() => setProducts([]));
  }, []);

  const scrollLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({
        left: -300,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({
        left: 300,
        behavior: "smooth",
      });
    }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 60 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const [text, setText] = useState("");
  const fullText = "Priyanshi Soni";

  const [isDeleting, setIsDeleting] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const speed = isDeleting ? 50 : 100;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setText(fullText.substring(0, index + 1));
        setIndex(index + 1);

        if (index + 1 === fullText.length) {
          setTimeout(() => setIsDeleting(true), 1200); // pause before delete
        }
      } else {
        setText(fullText.substring(0, index - 1));
        setIndex(index - 1);

        if (index - 1 === 0) {
          setIsDeleting(false);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [index, isDeleting]);

  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <div className="bg-gray-100 overflow-hidden">
      <section className="relative h-screen flex items-center justify-center text-white">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute w-full h-full object-cover"
        >
          <source src={herovideo} type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-black/60"></div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative text-center px-4"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-wide">
            Timeless Resin Art Creations ✨
          </h1>

          <p className="mt-4 text-sm md:text-xl text-gray-200">
            Crafted with passion. Designed to be uniquely yours.
          </p>

          <a
            href="https://wa.me/917069457271"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="mt-6 px-6 py-3 bg-purple-600 rounded-lg hover:bg-purple-700 transition">
              Shop Now
            </button>
          </a>
        </motion.div>
      </section>

      <section className="p-5 md:p-12 bg-white">
        <h2 className="text-2xl md:text-4xl text-black font-bold text-center mb-10">
          Featured Products ✨
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {products.length === 0 ? (
            <p className="col-span-full text-center">Loading...</p>
          ) : (
            products.slice(10, 14).map((product) => (
              <div
                key={product.id}
                onClick={() => setSelectedImg(product.img)}
                className="bg-white rounded-2xl shadow-md p-3 hover:shadow-2xl transition duration-300 group cursor-pointer flex flex-col justify-between"
              >
                {/* FIXED IMAGE BOX */}
                <div className="overflow-hidden rounded-xl flex items-center justify-center bg-gray-100 h-48 md:h-60">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="max-h-full max-w-full object-contain group-hover:scale-110 transition duration-500"
                  />
                </div>

                {/* NAME */}
                <h2 className="font-semibold text-black mt-4 text-sm md:text-lg text-center">
                  {product.name}
                </h2>
              </div>
            ))
          )}
        </div>
      </section>

      {/* 🔥 FULLSCREEN IMAGE MODAL */}
      {selectedImg && (
        <div
          className="fixed inset-0 z-50 bg-black flex items-center justify-center"
          onClick={() => setSelectedImg(null)}
        >
          {/* CLOSE BUTTON */}
          <button className="absolute top-4 right-4 text-white text-3xl z-50">
            ✕
          </button>

          {/* IMAGE */}
          <img
            src={selectedImg}
            alt="zoom"
            onClick={(e) => e.stopPropagation()}
            className="w-full h-full object-contain"
          />
        </div>
      )}

      <section className="py-20 bg-gradient-to-b from-gray-100 to-white relative">
        <h2 className="text-center text-3xl md:text-5xl font-extrabold mb-12 text-gray-800">
          🔥 Trending Products
        </h2>

        {/* LEFT BUTTON */}
        <button
          onClick={scrollLeft}
          className="absolute left-2 md:left-6 top-[270px] -translate-y-1/2 z-20 
    bg-white hover:bg-gray-100 border border-gray-200 
    shadow-lg rounded-full w-10 h-10 md:w-12 md:h-12 
    flex items-center justify-center 
    transition duration-300 hover:scale-110 active:scale-95"
        >
          👈
        </button>

        {/* RIGHT BUTTON */}
        <button
          onClick={scrollRight}
          className="absolute right-2 md:right-6 top-[270px] -translate-y-1/2 z-20 
    bg-white hover:bg-gray-100 border border-gray-200 
    shadow-lg rounded-full w-10 h-10 md:w-12 md:h-12 
    flex items-center justify-center 
    transition duration-300 hover:scale-110 active:scale-95"
        >
          👉
        </button>

        <div className="overflow-hidden px-4 md:px-10">
          <div
            ref={sliderRef}
            className="flex gap-4 md:gap-6 overflow-x-auto scroll-smooth no-scrollbar py-2"
          >
            {products.map((p, i) => (
              <div
                key={i}
                onClick={() => setSelectedImg(p.img)}
                className="min-w-[140px] md:min-w-[200px] flex-shrink-0 group relative cursor-pointer"
              >
                <img
                  src={p.img}
                  alt=""
                  className="w-full h-32 md:h-44 object-contain rounded-2xl shadow-md 
            group-hover:scale-110 transition duration-300"
                />

                {/* HOVER GLOW */}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-24 px-5 md:px-20 bg-gradient-to-b from-white to-gray-100 overflow-hidden">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* LEFT TEXT */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">
              Meet The Artist ✨
            </h2>

            <p className="text-gray-700 leading-relaxed text-sm md:text-lg">
              Hi, I’m{" "}
              <span className="font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                {text}
                <span className="animate-pulse text-purple-600"></span>
              </span>
              , a resin artist based in Ahmedabad.
              <br />
              <br />
              My journey began in 2024 with a single workshop and a vision to
              create something meaningful. What started as experimenting with
              small keychains has now evolved into a refined brand built on
              passion and precision.
              <br />
              <br />
              Every piece I create is not just art—it’s a story, handcrafted
              with love and designed to be as unique as you are.
            </p>

            <a
              href="https://wa.me/917069457271"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-8 px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-xl shadow-xl hover:scale-105 transition"
            >
              💬 Connect with Me
            </a>
          </motion.div>

          {/* RIGHT SIDE - PROFESSIONAL STACKED IMAGES */}
          <div className="relative h-[420px] hidden md:flex items-center justify-center">
            {/* CENTER MAIN IMAGE */}
            <motion.img
              src={products[22]?.img}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="w-52 h-52 object-cover rounded-3xl shadow-2xl z-10"
            />

            {/* LEFT IMAGE */}
            <motion.img
              src={products[19]?.img}
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="absolute left-10 w-40 h-40 object-cover rounded-2xl shadow-xl rotate-[-8deg]"
            />

            {/* RIGHT IMAGE */}
            <motion.img
              src={products[12]?.img}
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="absolute right-10 w-40 h-40 object-cover rounded-2xl shadow-xl rotate-[8deg]"
            />

            {/* BACK BLUR GLOW */}
            <div className="absolute w-72 h-72 bg-purple-300 opacity-20 blur-3xl rounded-full"></div>
          </div>
        </div>
      </section>
      <footer className="bg-black text-white pt-14 pb-8 px-5 md:px-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
          {/* BRAND */}
          <div>
            <h3 className="text-3xl font-bold mb-3 text-purple-500">
              pri.s_artique
            </h3>
            <p className="text-gray-400 text-sm">
              Premium handmade resin art crafted with passion. Unique designs
              just for you ✨
            </p>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="text-xl font-semibold mb-3">Contact</h4>
            <p className="text-gray-400 mb-2">📍 Ahmedabad, India</p>
            <p className="text-gray-400 mb-2">📞 +91 7069457271</p>

            <a
              href="https://wa.me/917069457271"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-3 px-4 py-2 bg-green-500 rounded-lg hover:bg-green-600 transition"
            >
              💬 Chat on WhatsApp
            </a>
          </div>

          {/* MAP */}
          <div>
            <h4 className="text-xl font-semibold mb-3">Location</h4>

            <div className="rounded-xl overflow-hidden shadow-lg border border-gray-800">
              <iframe
                title="Ahmedabad Location"
                src="https://www.google.com/maps?q=Ahmedabad,India&output=embed"
                className="w-full h-48 md:h-56 border-0"
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="border-t border-gray-800 mt-10 pt-4 text-center text-gray-500 text-sm">
          © 2026 pri.s_artique | Made with ❤️ by Riddhesh
        </div>
      </footer>
    </div>
  );
}

export default Home;
