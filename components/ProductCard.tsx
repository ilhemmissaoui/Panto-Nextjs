"use client";

import React from "react";
import { Icon } from "@iconify/react";
import Rating from "@/components/Rating";
import { Product } from "@/utils/products";
import {
  PRODUCT_CARD_WRAPPER,
  PRODUCT_CARD_IMAGE_WRAPPER,
  PRODUCT_CARD_IMAGE,
  PRODUCT_CARD_CONTENT,
  PRODUCT_CARD_CATEGORY,
  PRODUCT_CARD_NAME,
  PRODUCT_CARD_PRICE_WRAPPER,
  PRODUCT_CARD_PRICE,
  PRODUCT_CARD_BUTTON,
  PRODUCT_CARD_BUTTON_ICON,
} from "@/utils/tailwind-variables";

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className={PRODUCT_CARD_WRAPPER}>
      <div className={PRODUCT_CARD_IMAGE_WRAPPER}>
        <img
          src={`/products/${product.imageUrl}`}
          alt={product.name}
          className={PRODUCT_CARD_IMAGE}
        />
      </div>

      <div className={PRODUCT_CARD_CONTENT}>
        <h4 className={PRODUCT_CARD_CATEGORY}>{product.category}</h4>
        <h3 className={PRODUCT_CARD_NAME}>{product.name}</h3>
        <Rating rating={product.rating} />
         <div className={PRODUCT_CARD_PRICE_WRAPPER}>
  <p className={PRODUCT_CARD_PRICE}>
    <sup>$</sup> {product.price}
  </p>
  <button className={PRODUCT_CARD_BUTTON}>
  <Icon icon="ion:plus-round" className={PRODUCT_CARD_BUTTON_ICON} width={20} height={20} />
</button>
</div>
        </div>
      </div>
    
  );
};

export default ProductCard;
