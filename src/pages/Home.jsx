import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <motion.section
      className="home"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <h1>Hello, I'm <span className="highlight">Ryzza Damian</span>👋</h1>
      <p>Front-End Developer | React Enthusiast | Problem Solver</p>
      <Link to="/projects" className="btn">View My Work</Link>
    </motion.section>
  );
}