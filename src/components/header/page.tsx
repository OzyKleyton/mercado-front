import Image from 'next/image'
import Link from 'next/link'

export default function Header() {
  return (
    <div className=" static container mx-auto px-4 bg-primary rounded-3xl mt-12">
      <section className="flex flex-row justify-between items-center h-20">
        <div className="absolute top-3.5 ml-6">
          <Image
            src="/images/logo_mata.png"
            alt="logo do site."
            width={110}
            height={110}
          />
        </div>
        <div className=""></div>
        <nav className="flex gap-4 mr-6">
          <ul className="">
            <Link href="#" className="text-text-bold text-2xl font-bold">
              Sobre
            </Link>
          </ul>
          <ul className="">
            <Link href="#" className="text-text-bold text-2xl font-bold">
              Contato
            </Link>
          </ul>
        </nav>
      </section>
    </div>
  )
}
