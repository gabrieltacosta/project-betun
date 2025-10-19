"use client";

import Image from "next/image";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import {
  BriefcaseBusinessIcon,
  Building2Icon,
  ContactIcon,
  DrillIcon,
  HouseIcon,
  MenuIcon,
  NewspaperIcon,
  UsersIcon,
} from "lucide-react";
import Link from "next/link";
import { useIsMobile } from "@/hooks/use-mobile";
import { usePathname } from "next/navigation";
import { ModeToggle } from "./mode-toggle";

export default function Header() {
  const isMobile = useIsMobile();

  const pathName = usePathname();

  const menuItems = [
    {
      title: "Home",
      href: "/",
      icon: <HouseIcon />,
    },
    {
      title: "Sobre Nós",
      href: "/about",
      icon: <Building2Icon />,
    },
    {
      title: "Novidades",
      href: "/news",
      icon: <NewspaperIcon />,
    },
    {
      title: "Soluções",
      href: "/solutions",
      icon: <BriefcaseBusinessIcon />,
    },
    {
      title: "Serviços Realizados",
      href: "/services",
      icon: <DrillIcon />,
    },
    {
      title: "Clientes",
      href: "/customers",
      icon: <UsersIcon />,
    },
    {
      title: "Contato",
      href: "/contact",
      icon: <ContactIcon />,
    },
  ];

  return (
    <div className="flex w-full p-6 bg-red-800">
      <div className="container mx-auto flex items-center justify-between">
        <div>
          <Link href={"/"}>
            <Image src={"/logo.png"} width={180} height={83} alt="Logotipo" />
          </Link>
        </div>
        <div className="flex items-center gap-10">
          {isMobile ? (
            <Sheet>
              <SheetTrigger>
                <MenuIcon color="white" />
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Menu de Navegação</SheetTitle>
                  <SheetDescription>
                    Selecione a opção desejada para navegar pelo site.
                  </SheetDescription>
                </SheetHeader>
                <div className="grid flex-1 auto-rows-min gap-6 p-4">
                  {menuItems.map((item, index) => (
                    <div key={index} className="flex gap-3">
                      {item.icon}
                      <Link
                        className={`${
                          pathName === item.href
                            ? "underline font-semibold"
                            : ""
                        } hover:underline`}
                        href={item.href}
                      >
                        {item.title}
                      </Link>
                    </div>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          ) : (
            <nav className="flex text-zinc-100">
              <ul className="flex gap-3">
                {menuItems.map((item, index) => (
                  <Link
                    className={`${
                      pathName === item.href ? "underline font-semibold" : ""
                    } hover:underline`}
                    key={index}
                    href={item.href}
                  >
                    {item.title}
                  </Link>
                ))}
              </ul>
            </nav>
          )}
          <ModeToggle />
        </div>
      </div>
    </div>
  );
}
