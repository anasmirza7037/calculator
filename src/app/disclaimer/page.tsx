import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer — CalcHub",
  description:
    "CalcHub ka disclaimer — results aapki inputs par depend hain aur financial, medical ya legal advice ka replacement nahi hai.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-5 px-4 py-10 text-sm">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Disclaimer</h1>
      <p>
        CalcHub par diye gaye sabhi results sirf informational purpose ke liye hain.
        Inka koi bhi medical, financial, tax, legal ya professional advice ka
        replacement nahi hai.
      </p>
      <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
        <li>
          Financial calculators (EMI, SIP, interest, salary) approximations hain —
          actual bank terms, fees aur tax treatment alag ho sakte hain.
        </li>
        <li>
          Health calculators (BMI, calories) medical diagnosis nahi hain; qualified
          doctor se salah lein.
        </li>
        <li>
          Aapka input galat hua to result bhi galat hoga, isliye values dhyan se
          bharein.
        </li>
        <li>
          Site par ads aur external links hain — unka content hum manage nahi karte.
        </li>
      </ul>
    </article>
  );
}
