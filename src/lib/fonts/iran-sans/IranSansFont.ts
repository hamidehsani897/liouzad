import localFont from "next/font/local";

const IranSans = localFont({
  src: [
    {
      path: "../../../../public/fonts/iran-sans/IRANSansWeb_Light_FaNum.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../../../public/fonts/iran-sans/IRANSansWeb_FaNum.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../../../public/fonts/iran-sans/IRANSansWeb_Medium_FaNum.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../../../public/fonts/iran-sans/IRANSansWeb_Bold_FaNum.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../../../public/fonts/iran-sans/IRANSansWeb_Black_FaNum.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-IranSans",
});

export default IranSans;
