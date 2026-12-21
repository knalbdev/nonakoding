export type Question = {
  step: number;
  name: string;
  label: string;
  kind: "text" | "email" | "tel" | "textarea" | "select" | "multi";
  options?: string[];
  required: boolean;
};

export const questions: Question[] = [
  {
    "step": 0,
    "name": "name",
    "label": "Nama lengkap",
    "kind": "text",
    "required": true
  },
  {
    "step": 0,
    "name": "email",
    "label": "Alamat email aktif",
    "kind": "email",
    "required": true
  },
  {
    "step": 0,
    "name": "phone",
    "label": "Nomor WhatsApp aktif",
    "kind": "tel",
    "required": true
  },
  {
    "step": 0,
    "name": "occupation",
    "label": "Pekerjaan atau aktivitas saat ini",
    "kind": "select",
    "options": [
      "Pelajar",
      "Mahasiswa",
      "Karyawan / Profesional",
      "Freelancer",
      "Pengusaha / Pemilik Bisnis",
      "Lainnya"
    ],
    "required": true
  },
  {
    "step": 0,
    "name": "city",
    "label": "Kota domisili",
    "kind": "text",
    "required": true
  },
  {
    "step": 1,
    "name": "familiarity",
    "label": "Seberapa familiar kamu dengan penggunaan AI tools?",
    "kind": "select",
    "options": [
      "Pemula — belum pernah atau jarang menggunakan AI",
      "Dasar — pernah menggunakan AI untuk kebutuhan sederhana",
      "Menengah — cukup sering menggunakan AI untuk membantu pekerjaan",
      "Mahir — sudah terbiasa menggunakan AI dalam proses pengembangan"
    ],
    "required": true
  },
  {
    "step": 1,
    "name": "experience",
    "label": "Apakah kamu pernah membuat website atau aplikasi sebelumnya?",
    "kind": "select",
    "options": [
      "Belum pernah",
      "Pernah menggunakan platform no-code",
      "Pernah menggunakan AI coding tools",
      "Pernah membuat dengan pemrograman / coding"
    ],
    "required": true
  },
  {
    "step": 1,
    "name": "tools",
    "label": "AI tools apa saja yang pernah kamu gunakan?",
    "kind": "multi",
    "options": [
      "ChatGPT",
      "Gemini",
      "Claude",
      "Cursor",
      "Lovable",
      "Bolt.new",
      "Replit",
      "Lainnya",
      "Belum pernah menggunakan"
    ],
    "required": true
  },
  {
    "step": 2,
    "name": "product",
    "label": "Produk digital seperti apa yang ingin kamu buat?",
    "kind": "select",
    "options": [
      "Website / Landing Page",
      "Web Application",
      "Sistem Manajemen Bisnis",
      "Toko Online / E-commerce",
      "Aplikasi Produktivitas",
      "Lainnya"
    ],
    "required": true
  },
  {
    "step": 2,
    "name": "readiness",
    "label": "Apakah kamu sudah memiliki ide produk digital?",
    "kind": "select",
    "options": [
      "Sudah, saya memiliki ide yang cukup jelas",
      "Ada gambaran, tetapi masih perlu dikembangkan",
      "Belum punya ide dan ingin mencari inspirasi saat workshop"
    ],
    "required": true
  },
  {
    "step": 2,
    "name": "idea",
    "label": "Jika sudah memiliki ide, ceritakan secara singkat.",
    "kind": "textarea",
    "required": false
  },
  {
    "step": 2,
    "name": "goals",
    "label": "Apa yang ingin kamu capai setelah mengikuti workshop ini?",
    "kind": "multi",
    "options": [
      "Memahami konsep vibe coding",
      "Membuat aplikasi atau website pertama saya",
      "Belajar membuat tampilan antarmuka (frontend)",
      "Memahami backend dan integrasi database",
      "Belajar melakukan deployment agar produk bisa diakses online",
      "Meningkatkan kemampuan teknis dengan AI",
      "Membuat proyek untuk portofolio"
    ],
    "required": true
  },
  {
    "step": 3,
    "name": "laptop",
    "label": "Apakah kamu memiliki laptop untuk mengikuti workshop?",
    "kind": "select",
    "options": [
      "Ya",
      "Tidak"
    ],
    "required": true
  },
  {
    "step": 3,
    "name": "attendance",
    "label": "Apakah kamu bersedia mengikuti workshop selama dua hari penuh dan tatap muka?",
    "kind": "select",
    "options": [
      "Ya, saya bersedia mengikuti kedua hari",
      "Saya hanya bisa mengikuti sebagian sesi"
    ],
    "required": true
  },
  {
    "step": 3,
    "name": "source",
    "label": "Dari mana kamu mengetahui Fullstack Vibe Coding Intensive?",
    "kind": "select",
    "options": [
      "Instagram",
      "TikTok",
      "WhatsApp",
      "Teman / Komunitas",
      "NONAKODING",
      "Lainnya"
    ],
    "required": true
  },
  {
    "step": 3,
    "name": "notes",
    "label": "Pertanyaan atau catatan tambahan",
    "kind": "textarea",
    "required": false
  }
];

export function normalizePhone(value: string) {
  return value.trim().replace(/[ ()-]/g, "").replace(/^08/, "628").replace(/^\+/, "");
}
