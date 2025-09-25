export default function Hero() {
  return (
    <div className="flex flex-col container font-poppins ">
      <section className="w-[648px] items-center mt-36">
        <h1 className="font-bold text-6xl">
          <div className="text-[#B72223] flex gap-6">
            Mata
            <div className="text-[#299D38]">Redonda</div>
          </div>
          <div className="text-[#54575C]">Supermercado</div>
        </h1>
        <p className="mt-16 text-2xl">
          Qualidade e tradição que você confia.
          <br /> No Supermercado Mata Redonda, qualidade, economia e atendimento
          de verdade andam juntos. <br /> <br /> Tudo o que você precisa para o
          seu dia a dia com frescor, variedade e aquele preço que cabe no bolso.
        </p>
        <button
          className="bg-primary
         text-text-bold text-2xl 
         font-bold w-3xs h-16 rounded-4xl  
         mx-auto mt-12
         ml-40"
        >
          Conferir ofertas
        </button>
      </section>
    </div>
  )
}
