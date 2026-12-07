import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { HomePageLogo } from "../effects/effectsTS";

const MotionLink = motion.create(Link);

function Header({ header }) {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="mx-2 my-2 flex flex-row items-center justify-between gap-4 md:flex-row">
      <motion.div variants={HomePageLogo} initial="initial" animate="animate">
        <MotionLink
          to="/"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <h3 className="header-name text-white backdrop-blur-2xl">
            Jose Lorenzini
          </h3>

          <small className="font-black" style={{ color: "#b4fb51" }}>
            Full Stack Web Developer + DevOps {header}
          </small>
        </MotionLink>
      </motion.div>

      <nav className="flex items-center gap-5">
        <MotionLink
          to="/"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          Home
        </MotionLink>

        <MotionLink
          to="/about"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          About
        </MotionLink>

        <MotionLink
          to="/portafolio"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          Portafolio
        </MotionLink>

        <MotionLink
          to="/contact"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          Contact
        </MotionLink>
      </nav>


      
    </div>
  );
}

export default Header;
