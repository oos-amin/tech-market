import { LuShoppingBag, LuPhone, LuMail, LuMapPin, LuGithub } from "react-icons/lu";
import Button from "../ui/Button";

const categories = ["گوشی موبایل", "لپ‌تاپ", "تبلت", "ساعت هوشمند", "هدفون و هندزفری", "دوربین و پهپاد", "کامپیوتر رومیزی", "لوازم جانبی"];

const quickLinks = ["درباره ما", "همه محصولات", "سبد خرید", "علاقه‌مندی‌ها"];

function Footer() {
  return (
    <footer className="bg-[#f6f7f8] text-gray-600 border-t border-gray-200">
      <div className="mx-auto max-w-7xl px-5 py-10">
        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 text-white">
                <LuShoppingBag size={22} />
              </div>

              <h2 className="text-xl font-bold text-gray-900">تک‌مارکت</h2>
            </div>

            <p className="mb-5 text-sm leading-7">
              خرید آنلاین گوشی موبایل، لپ‌تاپ، تبلت، ساعت هوشمند و لوازم جانبی با ضمانت اصالت کالا و ارسال سریع.
            </p>

            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <LuPhone size={16} />
                شماره تماس فروشگاه شما
              </li>

              <li className="flex items-center gap-2">
                <LuMail size={16} />
                ایمیل پشتیبانی فروشگاه شما
              </li>

              <li className="flex items-center gap-2">
                <LuMapPin size={16} />
                نشانی فروشگاه یا انبار شما
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-5 font-bold text-gray-900">دسته‌بندی‌ها</h3>

            <ul className="space-y-4 text-sm">
              {categories.map((category) => (
                <li key={category}>
                  <a href="#" className="transition-colors hover:text-blue-700">
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 font-bold text-gray-900">دسترسی سریع</h3>

            <ul className="space-y-4 text-sm">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="transition-colors hover:text-blue-700">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="mb-5 font-bold text-gray-900">خبرنامه</h3>

            <p className="mb-5 text-sm leading-7">برای اطلاع از تخفیف‌ها و محصولات تازه، ایمیل خود را وارد کنید.</p>

            <form className="flex flex-wrap gap-2">
              <input
                type="email"
                placeholder="example@mail.com"
                required
                dir="ltr"
                className="min-w-0 flex-1 rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-600"
              />

              <Button type="submit" variant="primary">
                عضویت
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col mt-6 items-center justify-between gap-4 border-t border-gray-300 pt-6 text-xs sm:flex-row">
          <p>© 2026 تک‌مارکت - تمامی حقوق محفوظ است.</p>

          <a href="https://github.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 transition hover:text-blue-700">
            کد منبع روی GitHub
            <LuGithub size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
