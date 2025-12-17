"use client";

import Image from "next/image";
import Button from "@/components/Button";
import material1 from "@/public/images/material1.png";
import material2 from "@/public/images/material2.png";
import material3 from "@/public/images/material3.png";
import {
  MATERIALS_SECTION,
  MATERIALS_TEXT_WRAPPER,
  MATERIALS_SUBTITLE,
  MATERIALS_TITLE,
  MATERIALS_TEXT,
  MATERIALS_IMAGES_WRAPPER,
  MATERIALS_IMAGE_GROUP,
  MATERIALS_IMAGE_LARGE,
  MATERIALS_IMAGE,
} from "@/utils/tailwind-variables";

export default function Materials() {
  return (
    <section className={MATERIALS_SECTION}>
      <div className={MATERIALS_TEXT_WRAPPER}>
        <h3 className={MATERIALS_SUBTITLE}>Materials</h3>
        <h2 className={MATERIALS_TITLE}>
          Very serious materials for making furniture
        </h2>
        <p className={MATERIALS_TEXT}>
          Because panto was very serious about designing furniture for our
          environment, using a very expensive and famous capital but at a
          relatively low price
        </p>
        <Button text="More Info" />
      </div>

      <div className={MATERIALS_IMAGES_WRAPPER}>
        <div className={MATERIALS_IMAGE_GROUP}>
          <Image src={material1} alt="Material 1" className={MATERIALS_IMAGE} />
          <Image src={material2} alt="Material 2" className={MATERIALS_IMAGE} />
        </div>

        <div className={MATERIALS_IMAGE_LARGE}>
          <Image
            src={material3}
            alt="Material 3"
            className="object-cover"
            fill
          />
        </div>
      </div>
    </section>
  );
}
