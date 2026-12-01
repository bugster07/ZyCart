
import {
  Shirt,
  Smartphone,
  ShoppingBasket,
  Sparkles,
  Armchair,
  Dumbbell,
  BookOpen,
  Gamepad2,
  PawPrint,
  MoreHorizontal,
  ArrowRight,
} from "lucide-react";

const categories = [
  {
    name: "Fashion & Clothing",
    description: "Clothes, footwear and accessories",
    icon: Shirt,
  },
  {
    name: "Electronics",
    description: "Gadgets, devices and accessories",
    icon: Smartphone,
  },
  {
    name: "Grocery & Food",
    description: "Groceries, snacks and food items",
    icon: ShoppingBasket,
  },
  {
    name: "Beauty & Personal Care",
    description: "Skincare, makeup and wellness",
    icon: Sparkles,
  },
  {
    name: "Home & Furniture",
    description: "Furniture and home essentials",
    icon: Armchair,
  },
  {
    name: "Sports & Fitness",
    description: "Sports equipment and fitness gear",
    icon: Dumbbell,
  },
  {
    name: "Books & Stationery",
    description: "Books, notebooks and supplies",
    icon: BookOpen,
  },
  {
    name: "Toys & Games",
    description: "Toys, games and entertainment",
    icon: Gamepad2,
  },
  {
    name: "Pet Supplies",
    description: "Pet food and accessories",
    icon: PawPrint,
  },
  {
    name: "Other",
    description: "Explore other business categories",
    icon: MoreHorizontal,
  },
];

function BusinessCategory() {
  return (
    <div className="space-y-7">

      {/* Section Heading */}
      <div>
        <h3 className="text-sm font-semibold text-slate-800">
          What type of products do you sell?
        </h3>

        <p className="mt-1 text-xs text-slate-500">
          Select the category that best describes your business.
        </p>
      </div>

      {/* Category Grid */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <div
              key={category.name}
              className="group flex cursor-pointer items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 transition-all duration-200 hover:border-[#1746F5] hover:bg-blue-50/40 hover:shadow-sm"
            >
              {/* Icon */}
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#1746F5] transition-colors group-hover:bg-[#1746F5] group-hover:text-white">
                <Icon size={21} strokeWidth={1.8} />
              </div>

              {/* Details */}
              <div className="min-w-0 flex-1">
                <h4 className="text-sm font-semibold text-slate-800">
                  {category.name}
                </h4>

                <p className="mt-1 text-xs leading-5 text-slate-400">
                  {category.description}
                </p>
              </div>

              {/* Selection Indicator */}
              <div className="h-4 w-4 shrink-0 rounded-full border-2 border-slate-300 transition-colors group-hover:border-[#1746F5]" />
            </div>
          );
        })}

      </div>

      {/* Info */}
      <div className="rounded-xl bg-blue-50 px-4 py-3">
        <p className="text-xs leading-5 text-slate-600">
          You can add more product categories later from your
          seller dashboard.
        </p>
      </div>

      {/* Footer Actions */}
      <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">

        <p className="text-xs text-slate-400">
          Choose the category that fits your store.
        </p>

        <button
          type="button"
          disabled
          className="flex cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-[#1746F5] px-6 py-3 text-sm font-semibold text-white opacity-60"
        >
          Continue
          <ArrowRight size={17} />
        </button>

      </div>

    </div>
  );
}

export default BusinessCategory;
