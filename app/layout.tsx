import type { Metadata } from "next";
import { Poppins, Playfair_Display } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "EnterTraining - Entertainment Meets Training | Konsultan Pelatihan No.1",
  description:
    "EnterTraining adalah konsultan pelatihan yang menggabungkan Entertainment dan Training. Metode pelatihan dikemas fun & interaktif untuk perusahaan, bank, hotel, villa, dan instansi pemerintah.",
  keywords:
    "pelatihan karyawan, training perusahaan, konsultan pelatihan, entertainment training, team building, soft skill training, leadership training",
  openGraph: {
    title: "EnterTraining - Entertainment Meets Training",
    description:
      "Konsultan pelatihan dengan metode fun & interaktif. Dipercaya oleh perusahaan domestik, perbankan, perhotelan, dan instansi pemerintah.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${poppins.variable} ${playfair.variable} h-full antialiased scroll-smooth cursor-none`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9998] mix-blend-difference">
          <div className="cursor-dot w-3 h-3 bg-white rounded-full fixed top-0 left-0 transform -translate-x-1/2 -translate-y-1/2 transition-transform duration-100 ease-out" />
        </div>
        {children}
      </body>
    </html>
  );
}
