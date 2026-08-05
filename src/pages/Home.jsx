import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    title: "Laptop",
    price: 1200,
    image: "C:\Users\it\OneDrive\Desktop\programming\HTML projects\ITI\girl.png",
  },
  {
    id: 2,
    title: "Headphones",
    price: 150,
    image: "C:\Users\it\OneDrive\Desktop\programming\HTML projects\ITI\girl.png",
  },
  {
    id: 3,
    title: "Smart Watch",
    price: 300,
    image: "C:\Users\it\OneDrive\Desktop\programming\HTML projects\ITI\girl.png",
  },
];

function Home() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Products</h1>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              width: "220px",
            }}
          >
            <img src={product.image} alt={product.title} width="200" />

            <h3>{product.title}</h3>

            <p>${product.price}</p>

            <Link to={`/product/${product.id}`}>
              <button>View Details</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;