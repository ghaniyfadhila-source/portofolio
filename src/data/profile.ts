export const site = {
  url: "https://www.ghaniyfadhilaltaf.my.id",
  name: "Ghaniy Fadhil Altaf",
  label: "Full-Stack Web Developer & IoT",
  role: "Siswa PPLG SMKN 9 Semarang",
  school: "SMKN 9 Semarang",
  major: "PPLG",
  schoolPeriod: "2025–sekarang",
  location: "Semarang",
  locationFull: "Semarang, Jawa Tengah, Indonesia",
  photo: "/images/fadhil.webp",
  photoAlt: "Foto Ghaniy Fadhil Altaf, siswa PPLG SMKN 9 Semarang",
  email: "ghaniyfadhila@gmail.com",
  whatsappDisplay: "+62 831-0355-2129",
  whatsappUrl: "https://wa.me/6283103552129",
  socials: [
    { label: "GitHub", handle: "ghaniyfadhila-source", href: "https://github.com/ghaniyfadhila-source" },
    { label: "LinkedIn", handle: "ghaniy-fadhil-altaf", href: "https://www.linkedin.com/in/ghaniy-fadhil-altaf-697b37414" },
    { label: "Instagram", handle: "@jessaarrons", href: "https://www.instagram.com/jessaarrons" },
    { label: "npm", handle: "@ghaniy_fadhil", href: "https://www.npmjs.com/~ghaniy_fadhil" },
  ],
} as const;

export const tagline = `${site.name} — ${site.label} — ${site.role}`;

export const intro =
  "Saya membangun aplikasi web dan perangkat IoT: dari antarmuka React yang aksesibel sampai firmware yang membaca sensor dan kartu RFID.";
