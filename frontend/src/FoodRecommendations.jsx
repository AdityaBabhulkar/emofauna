import React from 'react';
import { motion } from 'framer-motion';

// Dog Assets
import dogMeatImg from './assets/dog_meat_chunks.png';
import dogKibbleImg from './assets/dog_kibbles.png';
import dogBonesImg from './assets/dog_bones.png';

// Cat Assets
import catSalmonImg from './assets/cat_salmon.png';
import catPateImg from './assets/cat_pate.png';
import catHairballImg from './assets/cat_hairball.png';

// Human Assets
import humanProteinImg from './assets/human_protein.png';
import humanKetoImg from './assets/human_keto.png';
import humanSuperfoodImg from './assets/human_superfood.png';

export default function FoodRecommendations({ animal }) {
  if (!animal || animal === 'Unknown') return null;

  let products = [];
  
  if (animal.toLowerCase() === 'dog') {
    products = [
      { id: 1, name: "Premium Fresh Meat Chunks", price: "$45.99", img: dogMeatImg, link: "https://www.amazon.com/s?k=premium+organic+dog+food" },
      { id: 2, name: "Healthy Kibbles Pro", price: "$32.50", img: dogKibbleImg, link: "https://www.amazon.com/s?k=healthy+kibbles+pro+dog" },
      { id: 3, name: "Nutri-Bone Supplements", price: "$18.99", img: dogBonesImg, link: "https://www.amazon.com/s?k=nutri+bone+dog" },
    ];
  } else if (animal.toLowerCase() === 'cat') {
    products = [
      { id: 1, name: "Wild Salmon Delight", price: "$35.00", img: catSalmonImg, link: "https://www.amazon.com/s?k=salmon+cat+food" },
      { id: 2, name: "Ocean Feast Pâté", price: "$22.99", img: catPateImg, link: "https://www.amazon.com/s?k=ocean+feast+pate+cat" },
      { id: 3, name: "Indoor Hairball Care", price: "$28.50", img: catHairballImg, link: "https://www.amazon.com/s?k=indoor+hairball+care+cat" },
    ];
  } else if (animal.toLowerCase() === 'human') {
    products = [
      { id: 1, name: "Max Protein Energy Bar", price: "$29.99", img: humanProteinImg, link: "https://www.amazon.com/s?k=protein+energy+bar" },
      { id: 2, name: "Keto Organic Snacks", price: "$19.50", img: humanKetoImg, link: "https://www.amazon.com/s?k=keto+organic+snacks" },
      { id: 3, name: "Vegan Superfood Blend", price: "$49.00", img: humanSuperfoodImg, link: "https://www.amazon.com/s?k=vegan+superfood+powders" },
    ];
  }

  return (
    <motion.div 
      className="food-recommendations"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
    >
      <div className="food-header">
        <h3>Recommended for {animal}s</h3>
        <p>Curated premium nutrition options based on AI detection</p>
      </div>
      <div className="food-grid">
        {products.map((product, i) => (
          <motion.div 
            className="food-card" 
            key={product.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.5 + (i * 0.1) }}
            whileHover={{ y: -5, boxShadow: "0 10px 30px rgba(255, 122, 69, 0.2)" }}
          >
            <div className="food-image-wrapper">
              <img src={product.img} alt={product.name} className="food-image" />
            </div>
            <div className="food-details">
              <h4>{product.name}</h4>
              <span className="food-price">{product.price}</span>
              <a href={product.link} target="_blank" rel="noopener noreferrer" className="buy-btn">
                View on Amazon
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
