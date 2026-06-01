import frame60 from "@/assets/partners/frame-60.png";
import frame62 from "@/assets/partners/frame-62.png";
import frame63 from "@/assets/partners/frame-63.png";
import frame64 from "@/assets/partners/frame-64.png";
import frame65 from "@/assets/partners/frame-65.png";
import frame66 from "@/assets/partners/frame-66.png";
import frame67 from "@/assets/partners/frame-67.png";
import frame68 from "@/assets/partners/frame-68.png";
import frame69 from "@/assets/partners/frame-69.png";
import frame70 from "@/assets/partners/frame-70.png";

export interface Partner {
  name: string;
  logo: string;
}

export const partners: Partner[] = [
  { name: "Aditya Birla Capital", logo: frame60 },
  { name: "Ageas Federal Life Insurance", logo: frame62 },
  { name: "Aviva Life Insurance", logo: frame63 },
  { name: "Bandhan Life", logo: frame64 },
  { name: "SBI General Insurance", logo: frame65 },
  { name: "SBI Life", logo: frame66 },
  { name: "Royal Sundaram Insurance", logo: frame67 },
  { name: "Reliance General Insurance", logo: frame68 },
  { name: "Pramerica Life Insurance", logo: frame69 },
  { name: "PNB MetLife", logo: frame70 },
];
