import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./ProductDetails.css";
import { IoCartSharp } from "react-icons/io5";
// import StarRating from "../components/StarRating";
// import { formatPrice } from "../utils/formatPrice";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!product) {
    return <h2 className="loading">Loading...</h2>;
  }

  return (
    <div className="details-container">

      <div className="image-box">
        <img src={product.image} alt={product.title} />
      </div>

      <div className="info-box">

        <span className="badge">Best Seller</span>

        <h1>{product.title}</h1>

       

        <h2 className="price">${product.price}</h2>

        <h3>Category</h3>
        <p>{product.category}</p>

        <h3>Description</h3>
        <p>{product.description}</p>

        <button>
            <IoCartSharp /> Add To Cart</button>

      </div>

    </div>
  );
}

export default ProductDetails;