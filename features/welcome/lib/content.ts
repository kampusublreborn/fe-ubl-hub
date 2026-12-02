// Narasi dari UBL (permintaan client): 1 slide sambutan + 2 slide fitur (4 + 3).
export type WelcomeStep = {
  title: (nama: string) => string;
  tagline?: string;
  body?: string;
  points?: { title: string; body: string }[];
  closing?: string;
};

export const WELCOME_STEPS: WelcomeStep[] = [
  {
    title: () => "Welcome to UBL One",
    tagline: "Stay Connected, Keep Growing, Create Impact.",
    body: "Perjalanan Anda bersama Universitas Bandar Lampung tidak berakhir saat wisuda. Temukan berbagai peluang, perluas jejaring profesional, tingkatkan kompetensi, dan nikmati berbagai manfaat eksklusif sebagai bagian dari keluarga besar alumni UBL.",
    closing: "One Platform, Unlimited Opportunities.",
  },
  {
    title: () => "Fitur dan manfaat eksklusif alumni",
    points: [
      {
        title: "Alumni Community",
        body: "Terhubung dengan sesama alumni lintas angkatan, program studi, industri, dan profesi untuk membangun jejaring serta peluang kolaborasi.",
      },
      {
        title: "Job Opportunities",
        body: "Akses informasi lowongan pekerjaan dan berbagai peluang profesional dari perusahaan, mitra industri, serta jaringan alumni UBL.",
      },
      {
        title: "Learning & Development",
        body: "Tingkatkan kompetensi melalui pelatihan, workshop, seminar, dan program pengembangan profesional yang relevan dengan kebutuhan industri.",
      },
      {
        title: "Professional Certification",
        body: "Akses informasi dan peluang sertifikasi kompetensi serta profesi untuk meningkatkan daya saing dan kredibilitas profesional.",
      },
    ],
  },
  {
    title: () => "Fitur dan manfaat eksklusif alumni",
    points: [
      {
        title: "Career Recommendation",
        body: "Temukan rekomendasi pengembangan karier sesuai dengan profil, talenta, kompetensi, pengalaman, dan aspirasi profesional Anda.",
      },
      {
        title: "Exclusive Alumni Privileges",
        body: "Nikmati diskon, promo, dan penawaran khusus dari berbagai merchant serta mitra kerja sama Universitas Bandar Lampung.",
      },
      {
        title: "Private Alumni Network",
        body: "Ruang komunikasi digital eksklusif bagi alumni UBL untuk berbagi informasi, berdiskusi, bertukar pengalaman, dan membangun kolaborasi dalam jaringan tertutup.",
      },
    ],
  },
];
