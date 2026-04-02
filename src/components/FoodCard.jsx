import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function FoodCard({ product }) {
  const navigate = useNavigate();

  return (
    <motion.div
      className="food-card"
      onClick={() => navigate(`/product/${product.code}`)}

      whileHover={{
        scale: 1.08,
        rotateX: 5,
        rotateY: -5
      }}

      whileTap={{ scale: 0.95 }}

      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h3>{product.product_name || "No Name"}</h3>
      <p>{product.brands || "Unknown brand"}</p>

      <motion.img
        src={product.image_small_url || "https://via.placeholder.com/100"}
        alt=""
        whileHover={{ scale: 1.1 }}
      />
    </motion.div>
  );
}

export default FoodCard;