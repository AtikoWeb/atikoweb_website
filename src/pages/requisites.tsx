function Requisites() {
  const items = [
    { label: "Организация", value: "ТОО «ATIKOWEB»" },
    { label: "БИН", value: "190540021116" },
    { label: "Расчетный счет", value: "KZ91722S000002158103" },
    { label: "Кбе 17 Банк бенефициара", value: 'АО "KASPI BANK"' },
    { label: "БИК", value: "CASPKZKA" },
    {
      label: "Телефон",
      value: (
        <a className="text-primary hover:underline" href="tel:+77086001010">
          +7 708 600 1010
        </a>
      ),
    },
    {
      label: "Сайт",
      value: (
        <>
          <a
            className="text-primary hover:underline mr-2"
            href="https://atikoweb.ru"
            rel="noopener noreferrer"
            target="_blank"
          >
            atikoweb.ru
          </a>
          <a
            className="text-primary hover:underline"
            href="https://atikoweb.kz"
            rel="noopener noreferrer"
            target="_blank"
          >
            atikoweb.kz
          </a>
        </>
      ),
    },
    {
      label: "Адрес",
      value: "050000, г. Алматы, ул. Бухар-Жырау 26/1, офис 33",
    },
  ];

  return (
    <div className="bg-gray-100 min-h-screen px-4 sm:px-6 lg:px-8 py-10">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-6">
          Реквизиты
        </h1>
        <div className="space-y-3">
          {items.map((item, index) => (
            <div
              key={index}
              className="flex items-center text-gray-800 text-base pb-1"
            >
              <span className="font-light">
                {item.label}:
                <span className="pl-3 font-semibold">{item.value}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Requisites;
