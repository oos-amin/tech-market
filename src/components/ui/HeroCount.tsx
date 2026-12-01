import CountUp from "react-countup";

type HeroCountType = {
  title: string;
  count: number;
  plus: string;
};

function HeroCount({ title, count, plus }: HeroCountType) {
  return (
    <div>
      <dd className="font-vazirBold text-zinc-800 text-3xl">
        <CountUp.default start={0} end={count} duration={0.8} />
        {plus}
      </dd>
      <dt className="text-xs text-gray-500">{title}</dt>
    </div>
  );
}

export default HeroCount;
