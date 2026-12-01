import Button from "./Button";
import { IoArrowBack } from "react-icons/io5";

type ErrorTypes = {
  title: string;
  subtitle: string;
  onClick?: () => void;
};

function ErrorState({ title, subtitle, onClick }: ErrorTypes) {
  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="font-extrabold tracking-tight text-gray-900 text-5xl sm:text-8xl">{title}</h1>

      <h2 className="mt-5 text-lg font-vazirMedium text-gray-700">{subtitle}</h2>

      <Button variant="primary" className="flex items-center gap-x-2 mt-4" onClick={onClick}>
        <span>تلاش مجدد</span>
        <IoArrowBack />
      </Button>
    </main>
  );
}

export default ErrorState;
