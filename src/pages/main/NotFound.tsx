import { Link } from "react-router-dom";
import { IoArrowBack } from "react-icons/io5";
import Button from "../../components/ui/Button";

export default function NotFound() {
  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="font-extrabold tracking-tight text-gray-900 text-7xl sm:text-8xl">404</h1>

      <h2 className="mt-5 text-xl font-bold text-gray-800">صفحه‌ای پیدا نشد!</h2>

      <p className="max-w-sm mt-2 text-sm leading-6 text-gray-500">متأسفیم، صفحه‌ای که دنبالش هستید وجود ندارد یا آدرس آن تغییر کرده است.</p>

      <Link to="/" className="mt-4">
        <Button variant="primary" className="flex items-center gap-x-2">
          <span>بازگشت به صفحه اصلی</span>
          <IoArrowBack />
        </Button>
      </Link>
    </main>
  );
}
