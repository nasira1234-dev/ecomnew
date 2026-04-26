"use client";

const navItems = [
  "Shop",
  "Categories",
  "Best Sellers",
  "New Arrivals",
  "Deals",
  "Support",
];

export default function Nav() {
  return (
    <>
      {navItems.map((label) => (
        <li key={label} className="group">
          <span className="flex cursor-pointer items-center py-3.5 font-display text-base text-jacarta-700 transition-colors hover:text-accent dark:text-white dark:hover:text-accent lg:px-5">
            {label}
          </span>
        </li>
      ))}
    </>
  );
}
