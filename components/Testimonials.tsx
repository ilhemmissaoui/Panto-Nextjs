"use client";

import { useState, useEffect } from "react";
import Image, { StaticImageData } from "next/image";
import Rating from "@/components/Rating";
import {
  TESTIMONIALS_SECTION,
  TESTIMONIALS_HEADER_WRAPPER,
  TESTIMONIALS_SUBHEADING,
  TESTIMONIALS_HEADING,
  TESTIMONIALS_SLIDER_WRAPPER,
  TESTIMONIALS_SLIDES,
  TESTIMONIALS_SLIDE,
  TESTIMONIALS_CARD_BG,
  TESTIMONIALS_CARD_CONTENT_WRAPPER,
  TESTIMONIALS_CARD_CONTENT,
  TESTIMONIALS_PROFILE_WRAPPER,
  TESTIMONIALS_NAME,
  TESTIMONIALS_VERIFIED,
  TESTIMONIALS_REVIEW,
  TESTIMONIALS_RATING_WRAPPER,
  TESTIMONIALS_BUTTON,
  TESTIMONIALS_BUTTON_LEFT,
  TESTIMONIALS_BUTTON_RIGHT,
} from "@/utils/tailwind-variables";

import testimonialBG1 from "@/public/images/testimonial1.png";
import testimonialBG2 from "@/public/images/testimonial2.png";
import testimonialBG3 from "@/public/images/testimonial3.png";
import reviewer1 from "@/public/images/reviewer1.png";
import reviewer2 from "@/public/images/reviewer2.png";
import reviewer3 from "@/public/images/reviewer3.png";

type Review = {
  name: string;
  review: string;
  image: StaticImageData;
  coverImg: StaticImageData;
  rating: number;
};

const reviews: Review[] = [
  { name: "John Doe", review: "Panto made my room feel more alive and minimalist. Highly recommend!", image: reviewer1, coverImg: testimonialBG1, rating: 4 },
  { name: "Jane Smith", review: "Great designs and superb service!", image: reviewer2, coverImg: testimonialBG2, rating: 5 },
  { name: "Michael Brown", review: "Very easy to work with.", image: reviewer3, coverImg: testimonialBG3, rating: 4 },
  { name: "Anna White", review: "Amazing service!", image: reviewer1, coverImg: testimonialBG1, rating: 5 },
  { name: "David Green", review: "Highly professional.", image: reviewer2, coverImg: testimonialBG2, rating: 4 },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const maxIndex = reviews.length - 3;

  const next = () => setIndex((i) => (i >= maxIndex ? 0 : i + 1));
  const prev = () => setIndex((i) => (i <= 0 ? maxIndex : i - 1));

  useEffect(() => {
    const timer = setInterval(next, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={TESTIMONIALS_SECTION}>
      <div className={TESTIMONIALS_HEADER_WRAPPER}>
        <p className={TESTIMONIALS_SUBHEADING}>Testimonials</p>
        <h2 className={TESTIMONIALS_HEADING}>What Our Clients Say</h2>
      </div>

      <div className={TESTIMONIALS_SLIDER_WRAPPER}>
        <div className={TESTIMONIALS_SLIDES} style={{ transform: `translateX(-${index * 33.333}%)` }}>
          {reviews.map((review, idx) => (
            <div key={idx} className={TESTIMONIALS_SLIDE}>
              <div className={TESTIMONIALS_CARD_BG} style={{ backgroundImage: `url(${review.coverImg.src})`, backgroundSize: "cover", backgroundPosition: "center" }}>
                <div className={TESTIMONIALS_CARD_CONTENT_WRAPPER}>
                  <div className={TESTIMONIALS_CARD_CONTENT}>
                    <div className={TESTIMONIALS_PROFILE_WRAPPER}>
                      <Image src={review.image} alt={review.name} width={80} height={80} className="object-cover" />
                    </div>
                    <h3 className={TESTIMONIALS_NAME}>{review.name}</h3>
                    <p className={TESTIMONIALS_VERIFIED}>Verified Customer</p>
                    <p className={TESTIMONIALS_REVIEW}>"{review.review}"</p>
                    <div className={TESTIMONIALS_RATING_WRAPPER}>
                      <Rating rating={review.rating} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button onClick={prev} className={`${TESTIMONIALS_BUTTON} ${TESTIMONIALS_BUTTON_LEFT}`}>‹</button>
        <button onClick={next} className={`${TESTIMONIALS_BUTTON} ${TESTIMONIALS_BUTTON_RIGHT}`}>›</button>
      </div>
    </div>
  );
}
