import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="flex flex-col w-full font-light mt-10 p-6 bg-zinc-100  text-black">
      <div className="container mx-auto flex items-center gap-3 justify-around text-xs sm:text-base">
        <div>
          <span>
            &copy;{new Date().getFullYear()} | Todos os direitos reservados.
          </span>
        </div>
        <div>
          <div>
            <Image
              src={"/logo.png"}
              width={100}
              height={100}
              alt="Logo Alternativo"
            />
          </div>
          <span>
            Tel: (12) 3308 2532 - Av Alfredo Ignácio Nogueira Penido, 335 sala
            407
            <br />
            Jardim Aquarius, São José dos Campos - SP - CEP: 12223-830
          </span>
        </div>
        <div>
          <span className="text-center text-xs text-neutral-500">
            Desenvolvido por{" "}
            <Link
              href={""}
              className="font-semibold italic underline text-orange-400"
            >
              HawkDev.
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
