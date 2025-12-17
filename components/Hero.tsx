"use client";

import Image from "next/image";
import {
  HERO_SECTION,
  HERO_BG_CONTAINER,
  HERO_BG_IMAGE,
  HERO_OVERLAY,
  HERO_CONTENT,
  HERO_TITLE,
  HERO_SUBTITLE,
  HERO_INPUT_CONTAINER,
  HERO_INPUT,
  HERO_INPUT_BUTTON,
  HERO_INPUT_ICON,
  HERO_BOTTOM_GRADIENT,
} from "@/utils/tailwind-variables";

export default function Hero() {
  return (
    <section className={HERO_SECTION}>
      <div className={HERO_BG_CONTAINER}>
        <Image
          src="/images/banner.png"
          alt="Banner"
          className={HERO_BG_IMAGE}
          fill
          priority
        />
        <div className={HERO_OVERLAY}></div>
      </div>

      <div className={HERO_CONTENT}>
        <h1 className={HERO_TITLE}>
          Make your interior more minimalistic & modern
        </h1>
        <p className={HERO_SUBTITLE}>
          Turn your room with Panto into a lot more minimalist and modern with
          ease and speed
        </p>

        <div className={HERO_INPUT_CONTAINER}>
          <input
            type="text"
            placeholder="Search furniture"
            className={HERO_INPUT}
          />
          <div className={HERO_INPUT_BUTTON}>
            <svg
              className={HERO_INPUT_ICON}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35M17 11a6 6 0 1 1-12 0 6 6 0 0 1 12 0z"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className={HERO_BOTTOM_GRADIENT}></div>

      <div className="hidden xl:block absolute bottom-40 left-24"></div>
      <div className="hidden xl:block absolute bottom-52 left-96"></div>
      <div className="hidden xl:block absolute bottom-24 right-[820px]"></div>
    </section>
  );
}
