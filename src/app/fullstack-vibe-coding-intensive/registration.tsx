"use client";

import { useRef, useState, type FormEvent } from "react";
import { register } from "./action";
import { normalizePhone, questions, type Question } from "./questions";
import type { paymentDetails } from "./payment";

const input = "mt-2 block w-full min-w-0 rounded-xl border border-stone-300 bg-white p-3 font-normal outline-pink-dark";
const steps = ["Informasi pribadi", "Pengalaman & latar belakang", "Ide produk digital", "Konfirmasi kehadiran", "Pembayaran"];

function Field({ question: q }: { question: Question }) {
  const props = { name: q.name, required: q.required, className: input };
  if (q.kind === "multi") return <fieldset>
    <legend>{q.label}</legend>
    <p className="mb-2 text-sm font-normal">Pilih satu atau lebih.</p>
    {q.options?.map(option => <label key={option} className="flex gap-3 py-1 font-normal">
      <input type="checkbox" className="accent-pink-dark" name={q.name} value={option}/>{option}
    </label>)}
  </fieldset>;
  return <label className="block min-w-0">{q.label} {!q.required && "(opsional)"}
    {q.kind === "select" ? <select {...props} defaultValue="">
      <option disabled value="">Pilih jawaban</option>
      {q.options?.map(option => <option key={option}>{option}</option>)}
    </select> : q.kind === "textarea" ? <textarea {...props} maxLength={1000}/> :
      <input {...props} type={q.kind} maxLength={q.kind === "email" ? 254 : 100}
        autoComplete={({name:"name",email:"email",phone:"tel",city:"address-level2"} as Record<string,string>)[q.name]}/>}
  </label>;
}

export function Registration({ active, payment }: {
  active: boolean;
  payment: ReturnType<typeof paymentDetails>;
}) {
  const [step, setStep] = useState(0);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<string | null>("");
  const panel = useRef<HTMLDivElement>(null);
  const ready = active && !!payment;
  function go(next: number) {
    setStep(next);
    setMessage("");
    panel.current?.focus({preventScroll:true});
    panel.current?.scrollIntoView({block:"start"});
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || (!ready && step === 4)) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const proof = data.get("proof");
    if (step === 4 && proof instanceof File && proof.size > 3 * 1024 * 1024)
      return setMessage("Ukuran bukti transfer maksimal 3 MB.");
    for (const element of form.querySelectorAll<HTMLInputElement>("fieldset[data-current=true] input, fieldset[data-current=true] select")) {
      if (!element.reportValidity()) return;
    }
    if (step === 0 && !/^[1-9]\d{8,14}$/.test(normalizePhone(String(data.get("phone")))))
      return setMessage("Periksa nomor WhatsApp. Gunakan format 08 atau +62.");
    for (const q of questions.filter(q => q.step === step && q.required)) {
      if (!String(data.get(q.name) ?? "").trim()) return setMessage("Lengkapi jawaban untuk “" + q.label + "”");
    }
    const tools = data.getAll("tools");
    if (step === 1 && tools.length > 1 && tools.includes("Belum pernah menggunakan"))
      return setMessage("Jika sudah memilih alat AI, hapus pilihan “Belum pernah menggunakan”.");
    if (step < 4) return go(step + 1);
    setPending(true);
    setMessage("");
    try {
      const result = await register(data);
      setMessage(result);
      if (!result) panel.current?.scrollIntoView({block:"start"});
    } catch {
      setMessage("Pengiriman belum bisa dikonfirmasi. Jangan transfer ulang. Hubungi panitia jika kendala berlanjut.");
    } finally {
      setPending(false);
    }
  }
  return <div ref={panel} tabIndex={-1} className="min-w-0 scroll-mt-20 rounded-3xl bg-white p-6 text-stone-900 outline-none sm:p-9">
    {message === null ? <div role="status">
      <h3 className="text-2xl font-bold text-pink-dark">Bukti transfer diterima</h3>
      <p className="mt-3">Pembayaranmu menunggu verifikasi panitia. Simpan bukti transfer sampai kamu menerima konfirmasi.</p>
    </div> : <form noValidate onSubmit={submit} className="grid min-w-0 gap-5 font-semibold">
      {!ready && <p role="status" className="rounded-xl bg-pink-50 p-3 text-pink-dark">Pratinjau formulir. Jawaban belum bisa dikirim. Jangan transfer dulu, ya.</p>}
      <div aria-live="polite">
        {payment && <p className="mb-3">Biaya per peserta · Rp{payment.amount.toLocaleString("id-ID")}</p>}
        <p className="text-sm text-pink-dark">Langkah {step+1} dari 5</p>
        <h3 className="text-2xl font-bold">{steps[step]}</h3>
        <div className="mt-3 h-1.5 rounded-full bg-stone-100"><div className="h-full rounded-full bg-pink-dark" style={{width:(step+1)*20+"%"}}/></div>
      </div>
      {steps.map((title,i) => <fieldset key={title} data-current={step===i} disabled={pending}
        className={step===i ? "grid min-w-0 gap-5" : "hidden"}>
        {questions.filter(q=>q.step===i).map(q=><Field key={q.name} question={q}/>)}
        {i===4 && !ready && <p>Setelah pendaftaran dibuka, isi nama pengirim dan unggah bukti transfer di sini (JPG, PNG atau WebP, maks. 3 MB).</p>}
        {i===4 && ready && <>
          <div className="rounded-xl bg-pink-50 p-4">
            <p>Transfer Rp{payment.amount.toLocaleString("id-ID")} ke</p>
            <p className="my-1 break-all text-xl text-pink-dark">{payment.bank} {payment.account}</p>
            <p>a.n. {payment.recipient}</p>
          </div>
          <label>Nama pemilik rekening pengirim<input className={input} name="sender" required maxLength={100}/></label>
          <label>Unggah bukti transfer
            <input className={input+" text-sm file:mr-2 file:font-semibold file:text-pink-dark"} name="proof" type="file" accept="image/jpeg,image/png,image/webp" required/>
            <span className="mt-2 block text-sm font-normal">JPG, PNG atau WebP, maks. 3 MB. Pastikan tanggal, nominal, dan tujuan terlihat. Tutupi saldo dan informasi pribadi lain.</span>
          </label>
          <label className="flex items-start gap-3 text-sm font-normal"><input type="checkbox" required name="consent" className="mt-1 accent-pink-dark"/>Saya setuju Nonakoding menyimpan data dan bukti transfer untuk verifikasi pembayaran serta menghubungi saya terkait kelas ini.</label>
        </>}
      </fieldset>)}
      <input hidden name="website" autoComplete="off"/>
      {message && <p role="alert" className="text-red-800">{message}</p>}
      <div className="flex gap-4">
        {step>0 && <button type="button" disabled={pending} onClick={()=>go(step-1)}>Kembali</button>}
        <button type="submit" disabled={(!ready && step === 4) || pending} className="flex-1 cursor-pointer rounded-xl bg-pink-dark p-4 text-white hover:bg-stone-900 disabled:opacity-60">{pending ? "Mengirim…" : step===4 ? "Kirim pendaftaran" : "Lanjut →"}</button>
      </div>
    </form>}
  </div>;
}
