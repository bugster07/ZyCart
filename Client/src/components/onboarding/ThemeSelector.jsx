
import {
  Check,
  ArrowRight,
  Eye,
  LayoutTemplate,
  Palette,
} from "lucide-react";

const themes = [
  {
    id: 1,
    name: "Minimal",
    description: "Clean and elegant design",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=700",
    tag: "Popular",
  },
  {
    id: 2,
    name: "Modern",
    description: "Bold and contemporary look",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=700",
    tag: "Trending",
  },
  {
    id: 3,
    name: "Classic",
    description: "Timeless shopping experience",
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?w=700",
    tag: null,
  },
  {
    id: 4,
    name: "Creative",
    description: "Unique and vibrant storefront",
    image:
      "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=700",
    tag: null,
  },
];

function ThemeSelector() {
  return (
    <div className="space-y-7">

      {/* Heading */}
      <div>
        <h3 className="text-sm font-semibold text-slate-800">
          Choose your store design
        </h3>

        <p className="mt-1 text-xs leading-5 text-slate-500">
          Select a theme that matches your brand identity.
          You can customize it later.
        </p>
      </div>

      {/* Theme Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

        {themes.map((theme) => (
          <div
            key={theme.id}
            className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-200 hover:border-[#1746F5] hover:shadow-md"
          >
            {/* Preview Image */}
            <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">

              <img
                src={theme.image}
                alt={`${theme.name} store theme preview`}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />

              {theme.tag && (
                <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-[10px] font-semibold text-[#1746F5] shadow-sm">
                  {theme.tag}
                </span>
              )}

              {/* Preview Overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-slate-900/0 opacity-0 transition-all duration-200 group-hover:bg-slate-900/40 group-hover:opacity-100">
                <button
                  type="button"
                  className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-lg"
                >
                  <Eye size={15} />
                  Preview
                </button>
              </div>
            </div>

            {/* Theme Details */}
            <div className="flex items-center justify-between gap-3 p-4">

              <div>
                <h4 className="text-sm font-semibold text-slate-800">
                  {theme.name}
                </h4>

                <p className="mt-1 text-xs text-slate-400">
                  {theme.description}
                </p>
              </div>

              <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-slate-300">
              </div>

            </div>
          </div>
        ))}

      </div>

      {/* Customization Info */}
      <div className="flex items-start gap-3 rounded-xl bg-blue-50 p-4">
        <Palette
          size={19}
          className="mt-0.5 shrink-0 text-[#1746F5]"
        />

        <div>
          <p className="text-sm font-semibold text-slate-700">
            Make it yours
          </p>

          <p className="mt-1 text-xs leading-5 text-slate-500">
            Customize colors, fonts, banners and layouts
            after setting up your store.
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">

        <p className="text-xs text-slate-400">
          Select a theme for your storefront.
        </p>

        <button
          type="button"
          disabled
          className="flex cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-[#1746F5] px-6 py-3 text-sm font-semibold text-white opacity-60"
        >
          Finish Setup
          <ArrowRight size={17} />
        </button>

      </div>

    </div>
  );
}

export default ThemeSelector;
