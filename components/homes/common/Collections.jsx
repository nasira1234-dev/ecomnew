"use client";
import { useEffect } from "react";
import { collections } from "@/data/collections";
import tippy from "tippy.js";
import Image from "next/image";
export default function Collections() {
  useEffect(() => {
    tippy("[data-tippy-content]");
  }, []);
  return (
    <section className="relative py-24 dark:bg-jacarta-800">
      <picture className="pointer-events-none absolute inset-0 -z-10 dark:hidden">
        <Image
          width={1920}
          height={789}
          src="/img/gradient_light.jpg"
          priority
          alt="gradient"
          className="h-full w-full"
        />
      </picture>
      <div className="container">
        <div className="mb-12 text-center font-display text-3xl text-jacarta-700 dark:text-white">
          <h2 className="inline">Top Selling Creators</h2>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-[1.875rem] lg:grid-cols-4">
          {collections.map((elm, i) => (
            <div
              key={i}
              className="flex rounded-2.5xl border border-jacarta-100 bg-white py-4 px-7 transition-shadow hover:shadow-lg dark:border-transparent dark:bg-jacarta-700"
            >
              <figure className="mr-4 rtl:mr-0 rtl:ml-4 shrink-0">
                <div className="relative block cursor-default">
                  <Image
                    width={48}
                    height={48}
                    src={elm.avatar}
                    alt="avatar 1"
                    className="rounded-2lg"
                    loading="lazy"
                  />
                  <div className="absolute -left-3 top-1/2 flex h-6 w-6 -translate-y-2/4 items-center justify-center rounded-full border-2 border-white bg-jacarta-700 text-xs text-white dark:border-jacarta-600">
                    {elm.id}
                  </div>
                  {elm.verified && (
                    <div
                      className="absolute -left-3 top-[60%] flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-green dark:border-jacarta-600"
                      data-tippy-content="Verified Collection"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        width="24"
                        height="24"
                        className="h-[.875rem] w-[.875rem] fill-white"
                      >
                        <path fill="none" d="M0 0h24v24H0z" />
                        <path d="M10 15.172l9.192-9.193 1.415 1.414L10 18l-6.364-6.364 1.414-1.414z" />
                      </svg>
                    </div>
                  )}
                </div>
              </figure>
              <div className="">
                <div className="block">
                  <span className="font-display font-semibold text-jacarta-700 dark:text-white">
                    {elm.name}
                  </span>
                </div>
                <span className="text-sm dark:text-jacarta-300">
                  {elm.price}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <button
            className="inline-block rounded-full bg-accent py-3 px-8 text-center font-semibold text-white shadow-accent-volume transition-all hover:bg-accent-dark"
          >
            View All Sellers
          </button>
        </div>
      </div>
    </section>
  );
}
