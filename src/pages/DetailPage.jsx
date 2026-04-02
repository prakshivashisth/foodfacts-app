import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function DetailPage({ saved, dispatch }) {
  const { barcode } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const isSaved = saved.some(p => p.code === barcode);

  useEffect(() => {
    let cancelled = false;

    const fetchProduct = async () => {
      try {
        const res = await axios.get(
          `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`
        );

        if (!cancelled) {
          setProduct(res.data.product);
          setLoading(false);
        }
      } catch {
        if (!cancelled) setLoading(false);
      }
    };

    fetchProduct();

    return () => (cancelled = true);
  }, [barcode]);

  if (loading) return <p>Loading...</p>;
  if (!product) return <p>Product not found</p>;

  const handleSave = () => {
    if (isSaved) {
      dispatch({ type: "REMOVE", code: barcode });
    } else {
      dispatch({ type: "ADD", product });
    }
  };

  return (
    <div className="detail-page">
      <button onClick={() => navigate(-1)}>Back</button>

      <h2>{product.product_name}</h2>
      <p>{product.brands}</p>

      <img src={product.image_front_url} width="150" />

      <h3>Nutrition</h3>
      <p>🔥 Calories: {product.nutriments?.energy_kcal_100g}</p>
      <p>🥑 Fat: {product.nutriments?.fat_100g}</p>
      <p>🍞 Carbs: {product.nutriments?.carbohydrates_100g}</p>
      <p>💪 Protein: {product.nutriments?.proteins_100g}</p>


      <button onClick={handleSave}>
        {isSaved ? "★ Remove" : "☆ Save"}
      </button>
    </div>
  );
}

export default DetailPage;