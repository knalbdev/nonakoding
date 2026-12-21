"use server";

import sharp from "sharp";
import { normalizePhone, questions } from "./questions";
import { paymentDetails } from "./payment";

export async function register(data: FormData) {
  const url = process.env.INTENSIVE_URL;
  const token = process.env.INTENSIVE_TOKEN;
  const payment = paymentDetails();
  if (!url || !token || !payment) return "Pendaftaran belum aktif.";
  const answers: Record<string,string> = {};
  for (const q of questions) {
    const values = data.getAll(q.name).map(v => typeof v === "string" ? v.trim() : "");
    const limit = q.kind === "textarea" ? 1000 : q.kind === "email" ? 254 : 100;
    if ((q.required && !values[0]) || values.length > (q.kind === "multi" ? q.options!.length : 1)
      || values.some(v => v.length > limit || (q.options && !q.options.includes(v)))
      || (q.name === "tools" && values.length > 1 && values.includes("Belum pernah menggunakan")))
      return "Periksa jawaban untuk “" + q.label + "”";
    answers[q.name] = values.join(", ");
  }
  answers.email = answers.email.toLowerCase();
  answers.phone = normalizePhone(answers.phone);
  const sender = data.get("sender");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answers.email) || !/^[1-9]\d{8,14}$/.test(answers.phone)
    || typeof sender !== "string" || !sender.trim() || sender.length > 100 || data.get("consent") !== "on" || data.get("website"))
    return "Periksa data pengirim, kontak, dan persetujuanmu.";

  const file = data.get("proof");
  if (!(file instanceof File) || !file.size || file.size > 3 * 1024 * 1024)
    return "Unggah gambar bukti transfer maksimal 3 MB.";
  let proof: string;
  try {
    const image = sharp(await file.arrayBuffer(), {limitInputPixels: 25000000});
    const {format, pages} = await image.metadata();
    if (!["jpeg", "png", "webp"].includes(format) || (pages && pages > 1)) return "Gunakan JPG, PNG, atau WebP tanpa animasi.";
    proof = (await image.rotate().resize(2400,2400,{fit:"inside",withoutEnlargement:true})
      .flatten({background:"white"}).jpeg({quality:90}).toBuffer()).toString("base64");
  } catch {
    return "Gambar tidak bisa dibaca. Coba gunakan tangkapan layar JPG atau PNG.";
  }
  try {
    const response = await fetch(url, {
      method: "POST", body: JSON.stringify({ token, ...answers, sender:sender.trim(), amount:payment.amount, proof }),
      headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(30000),
    });
    if (response.ok) {
      const result = await response.json();
      if (result.ok === true) return null;
      if (result.duplicate) return "Email sudah terdaftar. Bukti baru tidak disimpan. Hubungi panitia untuk koreksi dan jangan transfer ulang.";
    }
  } catch {
    // The write might have completed before a network timeout.
  }
  return "Pengiriman belum bisa dikonfirmasi. Coba lagi dengan email yang sama tanpa transfer ulang.";
}
