import { useEffect, useState } from "react";
import gsap from "gsap";

import CardsSlider, { CardData } from "@/components/backOffice.tsx";
import Calculator from "@/components/calculator.tsx";
import { Button } from "@nextui-org/button";
import CallBackForm from "@/components/callBackForm.tsx";

function Partners() {

  const [isOpen, setOpen] = useState(false);

  useEffect(() => {
    // Анимация текста
    gsap.fromTo(
      "#hero-text",
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
        delay: 0.3,
      },
    );

    // Анимация картинки
    gsap.fromTo(
      "#hero-image",
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: "power2.out",
        delay: 0.8,
      },
    );
  }, []);

  const partnerResponsibilitiesData: CardData[] = [
    {
      title: "Привлекает клиентов",
      description: "Использует свои каналы для расширения клиентской базы",
      type: "image",
      src: "/megaphone.png",
      imageStyles: "object-contain p-10 pt-36 object-сenter",
      blockStyles: "bg-white",
      titleStyles: "md:text-4xl text-2xl font-semibold md:w-[40vw]",
      descriptionStyles: "md:text-xl text-sm text-black/80 w-[70vw]",
    },
    {
      type: "image",
      src: "/pazzle.png",
      imageStyles: "object-contain mt-20 p-10 md:p-20 md:mt-32 object-center",
      title: "Продаёт и внедряет решения",
      description: "Связующее звено между продуктом и бизнесом клиента",
      blockStyles: "bg-black/90",
      titleStyles: "md:text-4xl text-white text-2xl font-semibold w-[70vw]",
      descriptionStyles: "md:text-xl text-sm text-white/80 w-[70vw]",
    },
    {
      type: "image",
      src: "hand_heart.png",
      imageStyles: "object-contain mt-10 md:p-2 md:mt-32 object-bottom",
      title: "Помогает клиентам",
      description: "Сопровождает, остаётся на связи и усиливает доверие",
      blockStyles: "bg-white",
      titleStyles: "md:text-4xl text-2xl font-semibold w-[70vw]",
      descriptionStyles: "md:text-xl text-sm text-black/80 w-[70vw]",
    },
  ];

  const partnerSupportData: CardData[] = [
    {
      title: "Обучим и будем на связи",
      description: "Проведём через все этапы, ответим на вопросы и поддержим в любой момент",
      type: "image",
      src: "/headphones.png",
      imageStyles: "object-contain pt-20 object-сenter",
      blockStyles: "bg-orange-200",
      titleStyles: "md:text-4xl text-2xl font-semibold text-black md:w-[40vw]",
      descriptionStyles: "md:text-xl text-sm text-black/80 w-[70vw]",
    },
    {
      type: "image",
      src: "/list.png",
      imageStyles: "object-contain mt-20 p-10 md:p-20 md:mt-32 object-center",
      title: "Поделимся опытом",
      description: "Расскажем, что работает, дадим проверенные подходы и материалы",
      blockStyles: "bg-black/90",
      titleStyles: "md:text-4xl text-white text-2xl font-semibold w-[70vw]",
      descriptionStyles: "md:text-xl text-sm text-white/80 w-[70vw]",
    },
    {
      type: "image",
      src: "money.png",
      imageStyles: "object-contain mt-10 md:p-20 md:mt-20 object-bottom",
      title: "Поможем увеличить доход",
      description: "Подскажем, как привлекать больше клиентов и зарабатывать больше",
      blockStyles: "bg-white",
      titleStyles: "md:text-4xl text-2xl font-semibold w-[70vw]",
      descriptionStyles: "md:text-xl text-sm text-black/80 w-[70vw]",
    },
  ];

  const renderText = (text: string) => {
    let firstWordRendered = false;

    return text.split("\n").map((line, lineIndex) => (
      <div key={lineIndex} className="flex justify-center">
        {line.split(" ").map((word, wordIndex) => {
          const isFirstWord = !firstWordRendered;

          if (isFirstWord) firstWordRendered = true;

          return (
            <span
              key={`${lineIndex}-${wordIndex}`}
              className={
                isFirstWord
                  ? "border-5 border-black rounded-full bg-gradient-to-b from-neutral-900 via-neutral-800 to-neutral-500 bg-clip-text text-transparent px-5 py-1 md:px-10 md:py-4 font-bold sm:text-xl text-[2.5rem] md:text-6xl lg:text-8xl"
                  : "font-bold sm:text-xl text-[2.5rem] md:text-6xl lg:text-8xl bg-gradient-to-b from-neutral-900 via-neutral-800 to-neutral-500 bg-clip-text text-transparent mx-1"
              }
            >
              {word}
            </span>
          );
        })}
      </div>
    ));
  };

  return (
    <div className={"bg-[#F6F5F7] min-h-screen"}>
      <div
        className="bg-white w-screen min-h-screen flex flex-col items-center justify-start pt-20 px-5 overflow-hidden">
        {/* Текст сверху */}
        <div className="text-center w-full max-w-4xl" id="hero-text">
          <div className="flex flex-wrap justify-center">
            {renderText("Зарабатывайте\n вместе с AtikoWeb")}
          </div>
        </div>

        {/* Картинка снизу */}
        <div className="w-full md:-mt-20 flex justify-center" id="hero-image">
          <img
            alt="Partners"
            className="w-full h-full md:w-[50vw]"
            src="/partners_hero.png"
          />
        </div>
      </div>

      <CardsSlider
        cards={partnerResponsibilitiesData}
        id={"partnerResponsibilities"}
        title={"Партнёр на практике"}
      />

      <Calculator />

      <CardsSlider
        cards={partnerSupportData}
        id={"partnerSupport"}
        title={"Мы рядом с вами"}
      />

      <div
        className="w-full mt-20 pt-20 min-h-screen bg-black/90 text-white flex flex-col items-center justify-center px-6 text-center">
        <h2 className="text-2xl sm:text-lg md:text-4xl font-bold text-orange-400 mb-3">
          Заинтересовали?
        </h2>

        <span className={'text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-tight max-w-2xl'}>
           Становитесь частью семьи AtikoWeb уже сейчас
        </span>

        <Button onPress={() => setOpen(true)} className={"bg-white font-semibold"} size="lg">
         Присоединиться к семье
        </Button>

        <img
          src="/simpsons.png"
          className="object-contain drop-shadow-[0_0_25px_rgba(255,255,255,0.2)]"
        />

      </div>

      <CallBackForm isPartner={true} isOpen={isOpen} onClose={() => setOpen(false)} />

    </div>
  );
}

export default Partners;
