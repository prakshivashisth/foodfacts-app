import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

function NavBar({ savedCount }) {
  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h3>🥗 FoodFacts</h3>

      <div>
        <NavLink to="/">Search</NavLink>

        <NavLink to="/saved">
          Saved
          {savedCount > 0 && (
            <motion.span
              className="badge"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
            >
              {savedCount}
            </motion.span>
          )}
        </NavLink>
      </div>
    </motion.nav>
  );
}

export default NavBar;