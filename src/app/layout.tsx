import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { ThemeProvider } from "@/components/theme-provider";

const montserrat = Montserrat({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Betun – Pinturas Industriais e Especializadas",
    template: "%s | Betun – Pinturas Industriais e Especializadas",
  },
  description:
    "SOLUÇÕES BETUN ENGENHARIA E CONSTRUÇÕES A BETUN ENGENHARIA tem seus colaboradores como o maior ativo de sua cadeira de fornecimento, investe e prioriza em talentos individuais de cada profissional e trabalha na potencialização do mesmo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={`${montserrat.className} w-full min-h-dvh antialiased`}
        cz-shortcut-listen="true"
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
