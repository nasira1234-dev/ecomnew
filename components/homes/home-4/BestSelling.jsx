"use client";

import { items2 } from "@/data/item";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import tippy from "tippy.js";

const BuyNowButton = ({ className = "" }) => (
  <button
    className={`font-display text-sm font-semibold text-white rounded-xl px-5 py-2 transition-all duration-100 select-none ${className}`}
    style={{
      background: "linear-gradient(135deg, #9E7CFF 0%, #8358FF 50%, #7444FF 100%)",
      boxShadow: "0 6px 0 #4d2db8, 0 8px 12px rgba(131,88,255,0.3)",
    }}
    onMouseDown={(e) => {
      e.currentTarget.style.boxShadow = "0 2px 0 #4d2db8, 0 4px 8px rgba(131,88,255,0.2)";
      e.currentTarget.style.transform = "translateY(4px)";
    }}
    onMouseUp={(e) => {
      e.currentTarget.style.boxShadow = "0 6px 0 #4d2db8, 0 8px 12px rgba(131,88,255,0.3)";
      e.currentTarget.style.transform = "translateY(0)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.boxShadow = "0 6px 0 #4d2db8, 0 8px 12px rgba(131,88,255,0.3)";
      e.currentTarget.style.transform = "translateY(0)";
    }}
  >
    🛒 Buy Now
  </button>
);

export default function BestSelling() {
  const [allItems, setAllItems] = useState(items2.slice(0, 4));

  useEffect(() => {
    tippy("[data-tippy-content]");
  }, []);

  const addLike = (id) => {
    setAllItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, liked: !item.liked, likes: item.liked ? item.likes - 1 : item.likes + 1 }
          : item
      )
    );
  };

  return (
    <section className="py-24 bg-light-base dark:bg-jacarta-800">
      <div className="container">
        <h2 className="mb-8 text-center font-display text-3xl text-jacarta-700 dark:text-white">
          <span
            className="mr-1 inline-block h-6 w-6 bg-contain bg-center text-xl"
            style={{
              backgroundImage:
                "url(https://cdn.jsdelivr.net/npm/emoji-datasource-apple@7.0.2/img/apple/64/1f525.png)",
            }}
          />
          Best Selling
        </h2>

        <div className="grid grid-cols-1 gap-[1.875rem] md:grid-cols-2 lg:grid-cols-4">
          {allItems.map((elm, i) => (
            <article key={i}>
              <div className="block rounded-2.5xl border border-jacarta-100 bg-white p-[1.1875rem] transition-shadow hover:shadow-lg dark:border-jacarta-700 dark:bg-jacarta-700">
                <figure className="relative">
                  {/* static image — no link */}
                  <div className="cursor-default">
                    <Image
                      width={230}
                      height={230}
                      src={elm.imageSrc}
                      alt={elm.title}
                      className="w-full rounded-[0.625rem]"
                      loading="lazy"
                    />
                  </div>

                  {/* like button */}
                  <div className="absolute top-3 right-3 flex items-center space-x-1 rounded-md bg-white p-2 dark:bg-jacarta-700">
                    <span
                      onClick={() => addLike(elm.id)}
                      className={`js-likes relative cursor-pointer before:absolute before:h-4 before:w-4 before:bg-[url('../img/heart-fill.svg')] before:bg-cover before:bg-center before:bg-no-repeat before:opacity-0 ${
                        elm.liked ? "js-likes--active" : ""
                      }`}
                      data-tippy-content="Favorite"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"
                        className="h-4 w-4 fill-jacarta-500 hover:fill-red dark:fill-jacarta-200 dark:hover:fill-red">
                        <path fill="none" d="M0 0H24V24H0z" />
                        <path d="M12.001 4.529c2.349-2.109 5.979-2.039 8.242.228 2.262 2.268 2.34 5.88.236 8.236l-8.48 8.492-8.478-8.492c-2.104-2.356-2.025-5.974.236-8.236 2.265-2.264 5.888-2.34 8.244-.228zm6.826 1.641c-1.5-1.502-3.92-1.563-5.49-.153l-1.335 1.198-1.336-1.197c-1.575-1.412-3.99-1.35-5.494.154-1.49 1.49-1.565 3.875-.192 5.451L12 18.654l7.02-7.03c1.374-1.577 1.299-3.959-.193-5.454z" />
                      </svg>
                    </span>
                    <span className="text-sm dark:text-jacarta-200">{elm.likes}</span>
                  </div>

                  {/* creator / owner avatars */}
                  <div className="absolute left-3 -bottom-3">
                    <div className="flex -space-x-2">
                      <Image width={20} height={20} src={elm.creatorAvatar} alt="creator"
                        className="h-6 w-6 rounded-full border-2 border-white hover:border-accent dark:border-jacarta-600 dark:hover:border-accent"
                        data-tippy-content={`Creator: ${elm.creator}`} />
                      <Image width={20} height={20} src={elm.ownerAvatar} alt="seller"
                        className="h-6 w-6 rounded-full border-2 border-white hover:border-accent dark:border-jacarta-600 dark:hover:border-accent"
                        data-tippy-content={`Seller: ${elm.owner}`} />
                    </div>
                  </div>
                </figure>

                {/* title + actions menu */}
                <div className="mt-7 flex items-center justify-between">
                  <span className="font-display text-base text-jacarta-700 dark:text-white">
                    {elm.title}
                  </span>
                  <div className="dropup rounded-full hover:bg-jacarta-100 dark:hover:bg-jacarta-600">
                    <a href="#" className="dropdown-toggle inline-flex h-8 w-8 items-center justify-center text-sm"
                      role="button" data-bs-toggle="dropdown" aria-expanded="false">
                      <svg width="16" height="4" viewBox="0 0 16 4" fill="none"
                        className="fill-jacarta-500 dark:fill-jacarta-200">
                        <circle cx="2" cy="2" r="2" /><circle cx="8" cy="2" r="2" /><circle cx="14" cy="2" r="2" />
                      </svg>
                    </a>
                    <div className="dropdown-menu dropdown-menu-end z-10 hidden min-w-[200px] whitespace-nowrap rounded-xl bg-white py-4 px-2 text-left shadow-xl dark:bg-jacarta-800">
                      <button className="block w-full rounded-xl px-5 py-2 text-left font-display text-sm transition-colors hover:bg-jacarta-50 dark:text-white dark:hover:bg-jacarta-600">
                        Add to Cart
                      </button>
                      <hr className="my-2 mx-4 h-px border-0 bg-jacarta-100 dark:bg-jacarta-600" />
                      <button className="block w-full rounded-xl px-5 py-2 text-left font-display text-sm transition-colors hover:bg-jacarta-50 dark:text-white dark:hover:bg-jacarta-600">
                        Share
                      </button>
                      <button className="block w-full rounded-xl px-5 py-2 text-left font-display text-sm transition-colors hover:bg-jacarta-50 dark:text-white dark:hover:bg-jacarta-600">
                        Report
                      </button>
                    </div>
                  </div>
                </div>

                {/* price + rating */}
                <div className="mt-2 text-sm">
                  <span className="mr-1 font-semibold text-jacarta-700 dark:text-jacarta-200">
                    ${elm.price}
                  </span>
                  <span className="text-jacarta-500 dark:text-jacarta-300">
                    ⭐ {elm.bidCount}
                  </span>
                </div>

                {/* 3D Buy Now */}
                <div className="mt-8">
                  <BuyNowButton />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
