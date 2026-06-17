import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";

function App() {
  const products = [
    {
      title: "Curso de React",
      description: "Aprenda React do zero ao avançado",
      price: "R$ 49,90",
      image: "https://via.placeholder.com/300",
    },
    {
      title: "Curso de JavaScript",
      description: "Domine lógica de programação",
      price: "R$ 39,90",
      image: "https://via.placeholder.com/300",
    },
    {
      title: "Ebook Front-end",
      description: "Guia completo de HTML, CSS e React",
      price: "R$ 19,90",
      image: "https://via.placeholder.com/300",
    },
  ];

  return (
    <>
      <Header />

      <Hero
        title="Aprenda as tecnologias do futuro."
        subtitle="Explore nossos produtos digitais exclusivos e impulsione sua carreira."
      />

      {products.map((product, index) => (
        <ProductCard
          key={index}
          title={product.title}
          description={product.description}
          price={product.price}
          image={product.image}
        />
      ))}

      <Footer />
    </>
  );
}

export default App;