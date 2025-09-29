const FitLicense = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 text-gray-800">
      <h1 className="text-3xl font-bold mb-6 text-center">Лицензионное соглашение</h1>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold">1. Определения</h2>
        <p>
          Данное Лицензионное соглашение (далее – «Соглашение») является
          юридически обязывающим документом между пользователем (далее – «Пользователь»)
          и компанией, предоставляющей программное обеспечение (далее – «Лицензиар»).
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold">2. Предоставление лицензии</h2>
        <p>
          Лицензиар предоставляет Пользователю ограниченную, неисключительную,
          непередаваемую лицензию на использование программного обеспечения
          исключительно в личных некоммерческих целях.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold">3. Ограничения</h2>
        <p>
          Пользователь не имеет права изменять, распространять, передавать в аренду,
          сдавать в сублицензию, декомпилировать или осуществлять обратную разработку
          программного обеспечения.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold">4. Конфиденциальность</h2>
        <p>
          Лицензиар обязуется защищать данные Пользователя в соответствии с Политикой
          конфиденциальности, доступной по адресу:
          <a href="https://atikoweb.kz/fitness/privacy-policy" target={'_blank'} className="text-blue-500 underline"> Политика конфиденциальности</a>.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold">5. Ответственность сторон</h2>
        <p>
          Лицензиар не несет ответственности за убытки, вызванные использованием
          программного обеспечения, включая потерю данных или повреждение оборудования.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold">6. Прекращение действия</h2>
        <p>
          Лицензиар имеет право прекратить действие данного Соглашения в случае
          нарушения его условий Пользователем. В этом случае Пользователь обязан
          прекратить использование программного обеспечения и удалить все его копии.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold">7. Контактные данные</h2>
        <p>
          По всем вопросам, связанным с данным Соглашением, Пользователь может
          обратиться по адресу электронной почты:
          <a href="mailto:support@atikoweb.kz" className="text-blue-500 underline"> sales@atikoweb.kz</a>.
        </p>
      </section>

      <p className="mt-6 text-center text-sm">
        Настоящее Соглашение вступает в силу с момента принятия его условий Пользователем.
      </p>
    </div>
  );
};

export default FitLicense;
