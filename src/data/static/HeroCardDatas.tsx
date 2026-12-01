import { LuTruck } from "react-icons/lu";
import { FiShield } from "react-icons/fi";
import { LuRefreshCcw } from "react-icons/lu";
import { FiHeadphones } from "react-icons/fi";
import type { ReactNode } from "react";

type HeroCardType = {
  id: number;
  icon: ReactNode;
  title: string;
  description: string;
};

export const HeroCardDatas: HeroCardType[] = [
  { id: 1, icon: <LuTruck />, title: "ارسال سریع", description: "تحویل در تهران زیر ۲۴ ساعت و سایر شهرها ۲ تا ۴ روز کاری" },
  { id: 2, icon: <FiShield />, title: "ضمانت اصالت", description: "تمام کالاها دارای گارانتی معتبر و اصالت تضمین‌شده هستند" },
  { id: 3, icon: <LuRefreshCcw />, title: "۷ روز ضمانت بازگشت", description: "در صورت عدم رضایت، کالا را تا یک هفته مرجوع کنید" },
  { id: 4, icon: <FiHeadphones />, title: "پشتیبانی ۲۴ ساعته", description: "کارشناسان ما در تمام روزهای هفته پاسخگوی شما هستند" },
];
