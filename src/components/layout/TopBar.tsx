import { ImInfo } from "react-icons/im";

function TopBar() {
  return (
    <div className="flex items-center justify-center py-2 text-sm text-gray-200 p gap-x-2 bg-zinc-800">
      <ImInfo />
      <p>
        نسخه نمایشی: این نسخه روی Vercel میزبانی می‌شود و بک‌اند ندارد و از Json Server برای شبیا سازی بک اند استفاده میشود. سبد خرید و علاقه‌مندی‌ها
        در مرورگر شما ذخیره می‌شوند.
      </p>
    </div>
  );
}

export default TopBar;
