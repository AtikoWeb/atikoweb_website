import Hero from "@/components/hero.tsx";
import CardsSlider, { CardData } from "@/components/backOffice.tsx";
import FullScreenVideo from "@/components/fullscreenVideo.tsx";
import Demo from "@/components/demo.tsx";
import Contacts from "@/components/contacts.tsx";
import Tariffs from "@/components/tariffs.tsx";
import BusinessTypes from "@/components/businessTypes.tsx";
import Docs from "@/components/docs.tsx";

export default function IndexPage() {
  const backOfficeCardsData: CardData[] = [
    {
      title: "Всё что нужно, в вашем смартфоне",
      description: "Ускорьте процессы бизнеса",
      type: "image",
      src: "/phone_hand.png",
      imageStyles: "object-contain md:pt-24 object-right-bottom",
      blockStyles: "bg-white",
      titleStyles: "md:text-4xl text-2xl font-semibold md:w-[40vw]",
      descriptionStyles: "md:text-2xl text-md text-black/50",
    },
    {
      type: "image",
      src: "/coffee.png",
      imageStyles: "object-contain md:mt-32 object-bottom",
      title: "Скажи “прощай” сложному учету!",
      description: "Учет стал настолько же простым, как выпить чашку кофе!",
      blockStyles: "bg-black/90",
      titleStyles: "md:text-4xl text-white text-2xl font-semibold w-[70vw]",
      descriptionStyles: "md:text-xl text-sm text-white/80 w-[70vw]",
    },
    {
      type: "video",
      src: "/profit.mp4",
      title: "Валовая прибыль",
      description: "Удобный график показывает сколько вы заработали",
      videoStyles: "object-contain md:mt-40 object-bottom md:p-24",
      blockStyles: "bg-white",
      titleStyles: "md:text-4xl text-2xl font-semibold",
      descriptionStyles: "md:text-2xl text-md text-black/50",
    },
    {
      type: "video",
      src: "/vacation.mp4",
      title: "Уехали в отпуск?",
      description: "Не проблема! Вы не привязаны к месту, работайте удалённо",
      videoStyles: "object-cover",
      blockStyles: "bg-white",
      titleStyles: "md:text-4xl text-white text-2xl font-semibold",
      descriptionStyles: "md:text-2xl text-md text-white/80",
    },
    {
      title: "Сколько денег в кассе ?",
      description: "Сейчас узнаем точно все внесения / изъятия",
      type: "image",
      src: "/cash.png",
      imageStyles: "object-contain mt-10 md:p-24 md:mt-20 object-center",
      blockStyles: "bg-white",
      titleStyles: "md:text-4xl text-2xl font-semibold md:w-[40vw]",
      descriptionStyles: "md:text-2xl w-[50vw] text-md text-black/50",
    },
    {
      title: "Наглядное разделение по видам оплат",
      description: "Четкое разделение по видам оплат для удобства",
      type: "image",
      src: "/payment-variant.png",
      imageStyles: "object-contain object-right-bottom lg:pt-28 mt-10 ml-5",
      blockStyles: "bg-black/90",
      titleStyles:
        "md:text-4xl text-white text-2xl w-[65vw] font-semibold md:w-[30vw]",
      descriptionStyles:
        "md:text-2xl w-[65vw] md:w-[30vw] text-md text-white/50",
    },
  ];

  const frontOfficeCardsData: CardData[] = [
    {
      title: "Легкая работа с кассой",
      description: "Все, что нужно для эффективной работы – под рукой",
      type: "image",
      src: "/pos.png",
      imageStyles: "object-contain pt-36 object-сenter",
      blockStyles: "bg-white",
      titleStyles: "md:text-4xl text-2xl font-semibold md:w-[40vw]",
      descriptionStyles: "md:text-2xl w-[80%] text-md text-black/50",
    },
    {
      type: "image",
      src: "/cancel.png",
      imageStyles: "object-contain mt-10 p-10 md:p-20 md:mt-32 object-center",
      title: "“Галя, у нас отмена” ?",
      description: "Никаких очередей и заморочек. Все быстро и просто!",
      blockStyles: "bg-black/90",
      titleStyles: "md:text-4xl text-white text-2xl font-semibold w-[70vw]",
      descriptionStyles: "md:text-xl text-sm text-white/80 w-[70vw]",
    },
    {
      type: "video",
      src: "/wifi-no.mp4",
      videoStyles: "object-cover mt-20",
      title: "Работает без интернета",
      description: "Касса работает без интернета до 72 часов",
      blockStyles: "bg-white",
      titleStyles: "md:text-4xl text-2xl font-semibold w-[70vw]",
      descriptionStyles: "md:text-xl text-sm text-black/80 w-[70vw]",
    },
  ];

  return (
    <div className={"bg-[#F6F5F7] min-h-screen"}>
      <Hero />
      <CardsSlider cards={backOfficeCardsData} />
      <FullScreenVideo />
      <CardsSlider
        cards={frontOfficeCardsData}
        id={"frontOffice"}
        title={"FrontOffice"}
      />
      <Demo />
      <BusinessTypes />
      <Tariffs />
      <Contacts />
      <Docs />
    </div>
  );
}
