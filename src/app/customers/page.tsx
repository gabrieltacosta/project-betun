import { Card, CardContent } from "@/components/ui/card";
import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Clientes",
};

export default function customersPage() {
  const clientes = Array(16).fill("/logo16.png");

  return (
    <main className="container mx-auto mt-10 p-4">
      <h2 className="text-2xl lg:text-5xl font-bold text-center mt-10">
        Clientes
      </h2>
      <div className="bg-[#F2F2F2] dark:bg-zinc-900 mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-6 place-items-center">
        {clientes.map((cliente, index) => (
          <Card
            key={index}
            className="max-w-64 max-h-64 flex flex-col items-center justify-center hover:scale-105 shadow-2xl transition-all"
          >
            <CardContent className="overflow-hidden">
              <Image src={cliente} alt={cliente} width={210} height={160} />
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  );
}
