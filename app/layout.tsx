import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import ToastProvider from "@/components/molecules/General/ToastProvider";
import { getCustomers } from "@/actions/Customers";
import { cookies } from "next/headers";
import { Customer } from "@/actions/Customers/types";
import Header from "@/components/molecules/Header";
import Footer from "@/components/molecules/Footer";

const OpenSans = localFont({
  src: "../public/fonts/Open_Sans/OpenSans-VariableFont_wdth,wght.ttf",
  variable: "--font-OpenSans",
  display: "swap",
});

const BigShouldersText = localFont({
  src: "../public/fonts/Big_Shoulders/static/BigShoulders-Regular.ttf",
  variable: "--font-BigShouldersText",
  display: "swap",
});

const Roboto = localFont({
  src: "../public/fonts/Roboto/Roboto-VariableFont_wdth,wght.ttf",
  variable: "--font-Roboto",
  display: "swap",
});

const RobotoSlab = localFont({
  src: "../public/fonts/Roboto_Slab/RobotoSlab-VariableFont_wght.ttf",
  variable: "--font-RobotoSlab",
  display: "swap",
});

const PoppinsRegular = localFont({
  src: "../public/fonts/Poppins/Poppins-Regular.ttf",
  variable: "--font-PoppinsRegular",
  display: "swap",
});

const PoppinsMedium = localFont({
  src: "../public/fonts/Poppins/Poppins-Medium.ttf",
  variable: "--font-PoppinsMedium",
  display: "swap",
});

const PoppinsThin = localFont({
  src: "../public/fonts/Poppins/Poppins-Thin.ttf",
  variable: "--font-PoppinsThin",
  display: "swap",
});

const Montserrat = localFont({
  src: "../public/fonts/Montserrat/Montserrat-VariableFont_wght.ttf",
  variable: "--font-Montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Posh Saver – Posh Saver",

  description:
    "Use your Posh Saver wallet to cover 25% of the total cost on millions of travel and lifestyle experiences worldwide. With Posh Saver, indulgence comes with a reward. Whether you're shopping, dining, or simply living well, every eligible transaction earns you 25% back in credit, instantly added to your Posh Saver wallet. You can then use that credit to save 25% off your next booking or purchase—across nearly 30 premium categories.",

  other: {
    // Google / Search Engine Tags
    "itemprop:name": "Posh Saver – Posh Saver",
    "itemprop:description": "",
    "itemprop:image": "",
    // Facebook Meta Tags
    "og:url": "https://poshsaver.com/",
    "og:type": "website",
    "og:title": "Posh Saver – Posh Saver",
    "og:description": "",
    "og:image": "",
    // Twitter Meta Tags
    "twitter:card": "summary_large_image",
    "twitter:title": "Posh Saver – Posh Saver",
    "twitter:description": "",
    "twitter:image": "",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  let data: Customer | null = null;

  if (cookieStore.get("access_token")) {
    data = (await getCustomers({ page_size: 1 })).results?.[0];
  }

  return (
    <html lang="en">
      <body
        className={`${OpenSans.variable} ${BigShouldersText.variable} ${Roboto.variable} ${RobotoSlab.variable} ${PoppinsRegular.variable} ${PoppinsMedium.variable} ${PoppinsThin.variable} ${Montserrat.variable}`}
      >
        <ToastProvider>
          <Header userData={data} />
          {children}
          <Footer />
        </ToastProvider>
      </body>
    </html>
  );
}
