"use client";

import Image from "next/image";
import Button from "@/components/Button";
import expriencesImg from "@/public/images/expricences.png";
import {
  EXPR_SECTION,
  EXPR_IMAGE_WRAPPER,
  EXPR_SUBTITLE,
  EXPR_TITLE,
  EXPR_TEXT,
} from "@/utils/tailwind-variables";

export default function Expricences() {
  return (
    <section className={EXPR_SECTION}>
      <div className={EXPR_IMAGE_WRAPPER}>
        <Image
          src={expriencesImg}
          alt="Experiences"
          className="object-cover"
          fill
        />
      </div>

      <div className="md:w-1/2 mx-auto">
        <h3 className={EXPR_SUBTITLE}>Experiences</h3>
        <h2 className={EXPR_TITLE}>we provide you the best experience</h2>
        <p className={EXPR_TEXT}>
          You don’t have to worry about the result because all of these
          interiors are made by people who are professionals in their fields
          with an elegant and lucurious style and with premium quality materials
        </p>
        <Button text="More Info" />
      </div>
    </section>
  );
}
