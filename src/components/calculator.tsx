import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@nextui-org/button";
import { Input } from "@nextui-org/input";
// @ts-ignore
import { Textfit } from "react-textfit";
import CallBackForm from "@/components/callBackForm.tsx";

// Подключаем ScrollTrigger к GSAP
gsap.registerPlugin(ScrollTrigger);

type CurrencyValue = "kzt" | "usd" | "rub";

type Currency = {
  title: string;
  value: CurrencyValue;
};

const currencies: Currency[] = [
  { title: "Тенге", value: "kzt" },
  { title: "Доллары", value: "usd" },
  { title: "Рубли", value: "rub" },
];

function Calculator() {
  const [period, setPeriod] = useState<"month" | "year">("month");
  const [currency, setCurrency] = useState<Currency>({
    title: "Тенге",
    value: "kzt",
  });
  const [users, setUsers] = useState(1);
  const [animatedReward, setAnimatedReward] = useState(1);
  const [showTopPartner, setShowTopPartner] = useState(false);
  const [isOpen, setOpen] = useState(false);

  const topPartnerThresholds: Record<CurrencyValue, number> = {
    kzt: 5_000_000,
    usd: 10_000,
    rub: 840_000,
  };

  const calculateReward = () => {
    const baseRates = {
      month: 8500,
      year: 85000,
    };

    const exchangeRates = {
      kzt: 1,
      usd: 1 / 500,
      rub: 1 / 6,
    };

    return baseRates[period] * users * 0.6 * exchangeRates[currency.value];
  };

  const reward = calculateReward();

  useEffect(() => {
    gsap.fromTo(
      "#calculator-main-text",
      { opacity: 0, y: -50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#calculator-main-text",
          start: "top 80%",
          end: "bottom top",
          toggleActions: "play none none none",
        },
      },
    );

    gsap.fromTo(
      "#calculator-card",
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#calculator-card",
          start: "top 80%",
          end: "bottom top",
          toggleActions: "play none none none",
        },
      },
    );
  }, []);

  useEffect(() => {
    const obj = { val: animatedReward };

    gsap.to(obj, {
      val: reward,
      duration: 1.2,
      ease: "power2.out",
      onUpdate: () => {
        const currentVal = Math.floor(obj.val);
        setAnimatedReward(currentVal);
      },
      onComplete: () => {
        // Показываем топ-партнера ТОЛЬКО после завершения анимации
        const threshold = topPartnerThresholds[currency.value];
        setShowTopPartner(reward >= threshold);
      },
    });
  }, [reward, currency]);

  return (
    <div className="w-screen px-[5%] flex flex-col mt-20">
      <h2
        className="text-3xl md:text-5xl font-semibold md:mb-10 mb-5"
        id="calculator-main-text"
      >
        Сколько вы заработаете
      </h2>

      <div className={"flex justify-center items-center"}>
        <div
          className="bg-white text-black w-full rounded-3xl flex flex-col md:flex-row justify-between overflow-hidden"
          id="calculator-card"
        >
          <div className="px-6 pt-10 pb-10 md:pt-14 md:pb-20 md:px-10">
            <p className="text-2xl font-semibold mb-10">
              Получайте до{" "}
              <span className="bg-orange-100 text-orange-500 px-3.5 py-1.5 rounded-full text-3xl font-bold">
                60%
              </span>
              {"  "}
              от платежей
            </p>
            <p className="text-xl font-semibold mb-4">
              Укажите период оформления
            </p>
            <div className="flex gap-3 mb-10">
              <button
                className={`px-6 py-2 rounded-full border ${period === "month" ? "bg-black text-white" : "border-black"}`}
                onClick={() => setPeriod("month")}
              >
                1 месяц
              </button>
              <button
                className={`px-6 py-2 rounded-full border ${period === "year" ? "bg-black text-white" : "border-black"}`}
                onClick={() => setPeriod("year")}
              >
                1 год
              </button>
            </div>

            <p className="text-xl font-semibold mb-4">Укажите валюту расчета</p>
            <div className="flex gap-3 mb-10">
              {currencies.map((cur) => (
                <button
                  key={cur.value}
                  className={`px-6 py-2 rounded-full border ${
                    currency.value === cur.value
                      ? "bg-black text-white"
                      : "border-black"
                  }`}
                  onClick={() => setCurrency(cur)}
                >
                  {cur.title}
                </button>
              ))}
            </div>

            <p className="text-xl font-semibold mb-2">
              Введите количество приведённых клиентов
            </p>
            <Input
              max={1_000_000_000}
              min={1}
              size="lg"
              type="tel"
              value={users.toLocaleString("ru-RU")} // формат с пробелами
              variant="bordered"
              onChange={(e) => {
                const raw = e.target.value.replace(/\s/g, ""); // убираем пробелы
                const numeric = Number(raw);

                if (!isNaN(numeric) && numeric <= 1_000_000_000) {
                  setUsers(numeric);
                }
              }}
            />
          </div>

          <div className="bg-black/90 w-full md:w-[45%] flex flex-col justify-center items-center text-center px-6 py-10">
            <p className="text-xl font-medium text-white/60 mb-5">
              Вы заработаете
            </p>
            <Textfit
              className="text-white font-bold mb-3 leading-tight"
              max={60} // максимально возможный шрифт для маленьких сумм
              min={10} // минимальный шрифт, если сумма очень длинная
              mode="single"
              style={{
                width: "100%",
                maxWidth: "100%",
                whiteSpace: "normal",
                wordBreak: "break-word",
              }}
            >
              {animatedReward.toLocaleString("ru-RU")}{" "}
              {currency.value === "usd"
                ? "$"
                : currency.value === "rub"
                  ? "₽"
                  : "₸"}
            </Textfit>
            {showTopPartner && (
              <p className="text-md w-80 text-green-300 font-semibold mb-4">
                Ого! Похоже, вы станете нашим главным партнёром 😎
              </p>
            )}
            <p className="text-sm text-white/60 mb-10">
              Расчёт калькулятора предварительный. <br /> Не является публичной
              офертой.
            </p>
            <Button
              onPress={() => setOpen(true)}
              className={"bg-white font-semibold"}
              size="lg"
            >
              Начать зарабатывать
            </Button>
          </div>
        </div>
      </div>

      <CallBackForm isPartner={true} isOpen={isOpen} onClose={() => setOpen(false)} />
    </div>
  );
}

export default Calculator;
