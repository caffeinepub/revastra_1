import { useState } from "react";
import SectionDivider from "./SectionDivider";

interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
  image: string;
  badge: string;
  badgeType: "bestseller" | "new" | "eco";
  description: string;
}

const menProducts: Product[] = [
  {
    id: "mens-kurta",
    name: "Teal Organic Kurta",
    category: "Kurtas",
    price: "₹1,399",
    image: "/assets/generated/product-mens-kurta.dim_600x700.jpg",
    badge: "Bestseller",
    badgeType: "bestseller",
    description: "Hand-embroidered organic cotton in deep teal",
  },
  {
    id: "mens-nehru",
    name: "Khadi Nehru Jacket",
    category: "Jackets",
    price: "₹2,799",
    image: "/assets/generated/product-mens-nehru.dim_600x700.jpg",
    badge: "Eco Certified",
    badgeType: "eco",
    description: "Handwoven khadi, zero-carbon production",
  },
  {
    id: "mens-dhoti",
    name: "Linen Dhoti Pants",
    category: "Bottoms",
    price: "₹1,199",
    image: "/assets/generated/product-mens-dhoti.dim_600x700.jpg",
    badge: "New",
    badgeType: "new",
    description: "Breathable organic linen, naturally dyed",
  },
  {
    id: "mens-shirt",
    name: "Block Print Shirt",
    category: "Shirts",
    price: "₹1,599",
    image: "/assets/generated/product-mens-shirt.dim_600x700.jpg",
    badge: "Artisan Made",
    badgeType: "eco",
    description: "Terracotta block-print, Rajasthan craft",
  },
];

const categories = ["All", "Kurtas", "Jackets", "Bottoms", "Shirts"];

const badgeStyles = {
  bestseller: "bg-brand-saffron text-brand-brown",
  new: "bg-brand-green text-white",
  eco: "bg-white/90 text-brand-green border border-brand-green/30",
};

export default function MenCollection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());

  const filtered =
    activeCategory === "All"
      ? menProducts
      : menProducts.filter((p) => p.category === activeCategory);

  const handleAdd = (id: string) => {
    setAddedIds((prev) => new Set([...prev, id]));
    setTimeout(() => {
      setAddedIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }, 1800);
  };

  return (
    <>
      <SectionDivider />
      <section
        id="men"
        className="py-20 lg:py-28 bg-brand-cream"
        aria-label="Shop men's collection"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          {/* Heading */}
          <div className="text-center mb-12">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-green mb-3 block">
              For Him
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-brown">
              Men's Collection
            </h2>
          </div>

          {/* Filter tabs */}
          <div
            className="flex justify-center mb-10"
            role="tablist"
            aria-label="Men's product category filters"
          >
            <div className="inline-flex gap-1 bg-brand-cream-dark rounded-full p-1 border border-brand-beige">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  data-ocid="men.tab"
                  className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                    activeCategory === cat
                      ? "bg-brand-saffron text-brand-brown shadow-xs"
                      : "text-brand-brown-mid hover:text-brand-brown hover:bg-white"
                  }`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Product grid */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((product, i) => (
              <li
                key={product.id}
                data-ocid={`men.item.${i + 1}`}
                className="group bg-white rounded-2xl overflow-hidden border border-brand-beige shadow-xs hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
              >
                {/* Image */}
                <div className="relative overflow-hidden aspect-[6/7] bg-brand-cream-dark">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  {/* Badge */}
                  <div
                    className={`absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold backdrop-blur-sm ${
                      badgeStyles[product.badgeType]
                    }`}
                  >
                    {product.badge === "Bestseller" && <span>⭐</span>}
                    {product.badge === "New" && <span>✨</span>}
                    {product.badge}
                  </div>
                </div>

                {/* Info */}
                <div className="p-4">
                  <span className="text-[10px] font-bold tracking-wider uppercase text-brand-green">
                    {product.category}
                  </span>
                  <h3 className="font-serif text-sm font-bold text-brand-brown mt-0.5 mb-0.5">
                    {product.name}
                  </h3>
                  <p className="text-[11px] text-brand-brown-mid mb-3">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-brand-saffron">
                      {product.price}
                    </span>
                    <button
                      type="button"
                      data-ocid={`men.button.${i + 1}`}
                      onClick={() => handleAdd(product.id)}
                      className={`text-xs font-bold px-3.5 py-2 rounded-full transition-all duration-200 ${
                        addedIds.has(product.id)
                          ? "bg-brand-green/10 text-brand-green"
                          : "bg-brand-saffron text-brand-brown hover:bg-brand-marigold active:scale-95"
                      }`}
                    >
                      {addedIds.has(product.id) ? "✓ Added" : "Add to Cart"}
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
