import { Check } from "lucide-react";
import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Sobre Nós",
};

export default function aboutPage() {
  const segments = [
    {
      name: "Petróleo e Gás",
    },
    {
      name: "Petroquímico",
    },
    {
      name: "Energia",
    },
    {
      name: "Siderurgia",
    },
    {
      name: "Metalurgia",
    },
    {
      name: "Mineração",
    },
    {
      name: "Papel e Celulose",
    },
    {
      name: "Gasoduto",
    },
  ];

  return (
    <main className="container mx-auto mt-10 p-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div>
          <Image
            src={"/navio.png"}
            alt="Empresa"
            width={800}
            height={400}
            className="shadow-black/70 shadow-xl hover:scale-105 transition-all"
          />
        </div>
        <div className="flex flex-col">
          <h2 className="text-2xl lg:text-5xl font-bold w-full border-b mb-10">
            A Empresa
          </h2>
          <p className="text-justify">
            A BETUN ENGENHARIA tem seus colaboradores como o maior ativo de sua
            cadeira de fornecimento, investe e prioriza em talentos individuais
            de cada profissional e trabalha na potencialização do mesmo.
          </p>
          <br />
          <p className="text-justify">
            A empresa conta com pessoas comprometidas para o estudo e à
            atualização de tecnologias para os setores que atua.
          </p>
        </div>
      </div>
      <div className="mt-20">
        <h2 className="text-2xl lg:text-5xl font-bold w-full border-b mb-10">
          Segmento de Negócios
        </h2>
        <p className="text-justify font-semibold">
          Flexibilidade com aprimoramento. Estes são os constantes ideais
          fundados na empresa, para que possamos atender os mais diversos
          segmentos de negócios, tais como:
        </p>
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 space-y-3 mt-10 font-semibold">
          {segments.map((segment, index) => (
            <div
              key={index}
              className="flex item-center gap-2 uppercase hover:underline"
            >
              <Check className="bg-red-800 rounded-full" color="white" />{" "}
              {segment.name}
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-20">
        <div className="flex flex-col">
          <h2 className="text-2xl lg:text-5xl font-bold w-full border-b mb-10">
            Qualidade
          </h2>
          <p className="text-justify">
            A Betun Engenharia e Construções ocupa posição de destaque em sua
            linha negócio. Soluções em Construção Civil, Construção Metálica e
            toda a linha de Manutenção Industrial e Naval. Conta com Caldeiraria
            e Jato/Pintura preparados ao atendimento de Clientes. O grupo mantém
            um portfolio de 16 anos de atuação com Projetos alcançados e
            desafios superados.
          </p>
          <br />
          <p className="text-justify">
            Mais do que fornecer Equipamento/Serviços a Betun Engenharia fornece
            soluções confiáveis aos seus clientes. Fornecer soluções é entender
            o cliente e suas necessidades, por isso a Betun Engenharia atende o
            ciclo de vida completo do produto, desde a engenharia, concepção,
            construção , montagem e manutenção, Saúde, Segurança e Meio Ambiente
            estão presentes do início ao fim de nossos processos, Certificados
            no Sistema Integrado ISO9001, 14000 e OSHAS18001 O Grupo tem
            comprometimento em conduzir os negócios de forma sustentável,
            desenvolvendo parcerias com 3º Setor e comunidades.
          </p>
        </div>
        <div>
          <Image
            src={"/industria.jpeg"}
            alt="Empresa"
            width={800}
            height={400}
            className="shadow-black/70 shadow-xl hover:scale-105 transition-all"
          />
        </div>
      </div>
      <div className="flex flex-col w-full border-t-2 border-red-800 bg-[#F2F2F2] dark:bg-zinc-900 p-6 mt-10">
        <p className="text-justify">
          A seleção de pessoas é item essencial para promover o sucesso no
          desenvolvimento de nossos projetos.
        </p>
        <br />
        <p className="text-justify">
          A avaliação individual é o ponto de partida para o planejamento anual
          de treinamento, onde a competência é aprimorada e desenvolvida. Um dos
          exemplo é disso são nossos Inspetores de Pintura que são qualificados
          pela ABRACO, e posteriormente certificados pelo SEQUI. Também mantemos
          contrato com o SENAI para qualificação dos Profissionais e
          Encarregados. Na empresa temos centro de treinamento para
          aprimoramento dos trabalhos executados e um programa de reciclagem
          anual.
        </p>
      </div>
      <div className="mt-20">
        <h2 className="text-2xl lg:text-5xl font-bold w-full border-b mb-10">
          Política e Gestão Integrada
        </h2>
        <ul className="list-disc p-6">
          <li>
            Realizar serviços em pinturas, anti-corrosivos e primer com
            qualidade atendendo aos requisitos do cliente e a satisfação do
            cliente.
          </li>
          <li>
            Comprometimento dos nossos colaboradores e parceiros para satisfazer
            aos requisitos legais e outros requisitos aplicáveis e buscando
            melhoria contínua e aumentando o desempenho do SGI.
          </li>
          <li>
            Comprometimento dos nosso colaboradores e parceiros para proteger o
            meio ambiente, prevenindo a poluição com práticas ambientais
            adequadas nos serviços de pinturas, anti-corrosivos e primer.
          </li>
          <li>
            Fornecendo condições de trabalhos com saúde e segurança aos nossos
            colaboradores e parceiros identificando, prevenindo e controlando
            riscos e perigos dos serviços de pintura, anti-corrosivos e primer,
            com a participação e contribuição dos nossos colaboradores e
            parceiros.
          </li>
          <li>
            Desdobrando esta política nos objetivos dos negócios da Betun.
          </li>
        </ul>
        <br />
        <p className="text-justify">
          Esta política do SGI está disponível como informação documentada para
          todos colaboradores e partes interessadas e é analisada numa
          frequência anual para assegurar que esta pertinente e adequada para
          Betun.
        </p>
      </div>
    </main>
  );
}
