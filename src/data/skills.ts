export type SkillCategory = {
  name: string;
  items: string[];
  proof: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    name: "Frontend",
    items: ["React 19", "Next.js", "TypeScript", "Tailwind CSS"],
    proof: ["isyaratkita", "skill-manager", "klinik-dr-alini"],
  },
  {
    name: "Backend",
    items: ["Laravel 11", "Filament", "Node.js"],
    proof: ["kasir-cashless-skanilan", "smart-room"],
  },
  {
    name: "Database",
    items: ["PostgreSQL", "SQLite", "MySQL"],
    proof: ["smart-room", "kasir-cashless-skanilan"],
  },
  {
    name: "IoT",
    items: ["ESP8266/ESP32", "PlatformIO", "RFID RC522", "DHT11"],
    proof: ["kasir-cashless-skanilan", "smart-room"],
  },
  {
    name: "AI & Integrasi",
    items: ["MediaPipe", "Gemini API", "WhatsApp AI (WAHA)"],
    proof: ["isyaratkita", "smart-room"],
  },
  {
    name: "Tools",
    items: ["Git/GitHub", "Vercel", "Linux"],
    proof: ["skill-manager", "isyaratkita"],
  },
];
