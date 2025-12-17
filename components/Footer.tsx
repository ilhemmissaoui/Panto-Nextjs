"use client";

import Link from "next/link";
import {
  FOOTER_WRAPPER,
  FOOTER_CONTAINER,
  FOOTER_TITLE,
  FOOTER_SUBTITLE,
  FOOTER_LIST,
  FOOTER_LINK,
  FOOTER_SOCIAL_ICON,
  FOOTER_BOTTOM,
  FOOTER_BOTTOM_LINKS,
} from "@/utils/tailwind-variables";

export default function Footer() {
  return (
    <footer className={FOOTER_WRAPPER}>
      <div className={FOOTER_CONTAINER}>
        <div className="md:col-span-2">
          <h2 className={FOOTER_TITLE}>Panto</h2>
          <p className="md:mr-12">
            The advantage of hiring a workspace with us is that givees you
            comfortable service and all-around facilities.
          </p>
        </div>

        <div>
          <h3 className={FOOTER_SUBTITLE}>Services</h3>
          <ul className={FOOTER_LIST}>
            <li>
              <Link href="#" className={FOOTER_LINK}>
                Email marketing
              </Link>
            </li>
            <li>
              <Link href="#" className={FOOTER_LINK}>
                Campaigns
              </Link>
            </li>
            <li>
              <Link href="#" className={FOOTER_LINK}>
                Branding
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className={FOOTER_SUBTITLE}>Furniture</h3>
          <ul className={FOOTER_LIST}>
            <li>
              <Link href="#" className={FOOTER_LINK}>
                Bed
              </Link>
            </li>
            <li>
              <Link href="#" className={FOOTER_LINK}>
                Chair
              </Link>
            </li>
            <li>
              <Link href="#" className={FOOTER_LINK}>
                All
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className={FOOTER_SUBTITLE}>Follow Us</h3>
          <div className="flex flex-col space-y-2">
            <Link
              href="#"
              className="flex items-center space-x-2 hover:text-primary transition"
            >
              <svg
                className={FOOTER_SOCIAL_ICON}
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M22.675 0h-21.35C.594 0 0 .593 0 1.325v21.351C0 23.406.594 24 1.325 24h11.495v-9.294H9.691V11.23h3.129V8.413c0-3.1 1.893-4.788 4.66-4.788 1.325 0 2.464.099 2.795.143v3.24l-1.918.001c-1.505 0-1.797.716-1.797 1.767v2.318h3.587l-.467 3.477h-3.12V24h6.116C23.406 24 24 23.406 24 22.676V1.324C24 .594 23.406 0 22.675 0z" />
              </svg>
              <span>Facebook</span>
            </Link>

            <Link
              href="#"
              className="flex items-center space-x-2 hover:text-primary transition"
            >
              <svg
                className={FOOTER_SOCIAL_ICON}
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M24 4.557a9.93 9.93 0 0 1-2.828.775A4.932 4.932 0 0 0 23.337 3.1a9.864 9.864 0 0 1-3.127 1.196 4.916 4.916 0 0 0-8.379 4.482A13.944 13.944 0 0 1 1.671 3.149a4.916 4.916 0 0 0 1.523 6.556 4.904 4.904 0 0 1-2.228-.616v.062a4.917 4.917 0 0 0 3.946 4.817 4.918 4.918 0 0 1-2.224.085 4.918 4.918 0 0 0 4.59 3.417 9.867 9.867 0 0 1-6.102 2.104 9.884 9.884 0 0 1-1.175-.069 13.945 13.945 0 0 0 7.548 2.212c9.14 0 14.307-7.721 14.307-14.412 0-.219-.005-.436-.015-.653A10.234 10.234 0 0 0 24 4.557z" />
              </svg>
              <span>Twitter</span>
            </Link>

            <Link
              href="#"
              className="flex items-center space-x-2 hover:text-primary transition"
            >
              <svg
                className={FOOTER_SOCIAL_ICON}
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zm8.364 1.5a.875.875 0 1 1 0 1.75.875.875 0 0 1 0-1.75zm-4.364 1.062a5.188 5.188 0 1 1 0 10.376 5.188 5.188 0 0 1 0-10.376zm0 1.5a3.688 3.688 0 1 0 0 7.376 3.688 3.688 0 0 0 0-7.376z" />
              </svg>
              <span>Instagram</span>
            </Link>
          </div>
        </div>
      </div>

      <div className={FOOTER_BOTTOM}>
        <p>&copy; {new Date().getFullYear()} Copyright © 2025</p>
        <p className={FOOTER_BOTTOM_LINKS}>
          <Link href="#">Terms & Conditions</Link>
          <Link href="#">Privacy Policy</Link>
        </p>
      </div>
    </footer>
  );
}
