"use client";

import { useState } from "react";
import { products } from "@/utils/products";
import ProductCard from "./ProductCard";
import Image from "next/image";
import btnIcon from "@/public/images/button-icon.png";
import {
  PRODUCTS_SECTION,
  PRODUCTS_CONTAINER,
  PRODUCTS_HEADLINE,
  PRODUCTS_CATEGORIES_WRAPPER,
  PRODUCTS_CATEGORIES_LIST,
  PRODUCTS_CATEGORY_BUTTON,
  PRODUCTS_CATEGORY_SELECTED,
  PRODUCTS_CATEGORY_DEFAULT,
  PRODUCTS_GRID,
  PRODUCTS_LOADMORE_WRAPPER,
  PRODUCTS_LOADMORE_BUTTON,
  PRODUCTS_VIEWALL_ICON,
  PRODUCTS_VIEWALL_TEXT,
  PRODUCTS_VIEWALL_LINK,
  PRODUCTS_VIEWALL_WRAPPER,
} from "@/utils/tailwind-variables";

interface ProductsProps {
  headline: string;
}

const Products: React.FC<ProductsProps> = ({ headline }) => {
  const categories = ["Chair", "Beds", "Sofa", "Lamp"];
  const [selectedCategory, setSelectedCategory] = useState<string>("Chair");
  const [visibleProducts, setVisibleProducts] = useState<number>(4);

  const filteredProducts = products.filter(
    (product) => product.category === selectedCategory
  );

  const loadMoreProducts = () => setVisibleProducts((prev) => prev + 4);

  return (
    <div className={PRODUCTS_SECTION}>
      <div className={PRODUCTS_CONTAINER}>
        <h2 className={PRODUCTS_HEADLINE}>{headline}</h2>

        <div className={PRODUCTS_CATEGORIES_WRAPPER}>
          <div className={PRODUCTS_CATEGORIES_LIST}>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setVisibleProducts(4);
                }}
                className={`${PRODUCTS_CATEGORY_BUTTON} ${
                  selectedCategory === category
                    ? PRODUCTS_CATEGORY_SELECTED
                    : PRODUCTS_CATEGORY_DEFAULT
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className={PRODUCTS_GRID}>
          {filteredProducts.slice(0, visibleProducts).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {visibleProducts < filteredProducts.length && (
          <div className={PRODUCTS_LOADMORE_WRAPPER}>
            <button
              onClick={loadMoreProducts}
              className={PRODUCTS_LOADMORE_BUTTON}
            >
              View More
              <Image src={btnIcon} alt="Button Icon" width={16} height={16} />
            </button>
          </div>
        )}
        <div className={PRODUCTS_VIEWALL_WRAPPER}>
            <p className={PRODUCTS_VIEWALL_TEXT}>View All</p>
            <svg
              className={PRODUCTS_VIEWALL_ICON}
              width="48"
              height="24"
              viewBox="0 0 48 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4.5 12.4002H42M42 12.4002C42 12.4002 37.5119 9.44867 36.6 7.00024M42 12.4002C42 12.4002 38.0324 15.1736 36.6 17.8002"
                stroke="#E58411"
                strokeLinecap="square"
              />
            </svg>
        </div>
      </div>
    </div>
  );
};

export default Products;
