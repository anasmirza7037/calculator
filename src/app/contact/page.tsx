import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us — CalcHub",
  description:
    "CalcHub se contact karein — naya calculator request, correction, ya ad partnership ke liye humse sampark karein.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-10">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Contact Us</h1>
      <p className="text-muted-foreground">
        Kisi bhi vishay par baat karna hai? Neeche diye gaye tareeke se hum tak
        pahunch sakte hain.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border p-4">
          <p className="font-medium">General Support</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Email: support@calchub.example
            <br />
            Hum aapke message ka jawab aam tor par 2-3 working days mein dete hain.
          </p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="font-medium">New Calculator Request</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Email: suggest@calchub.example
            <br />
            Humare liye sabse helpful cheez hai aapka suggestion.
          </p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="font-medium">Advertising</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Email: ads@calchub.example
            <br />
            Website ads aur partnerships ke liye.
          </p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="font-medium">Privacy & Legal</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Email: legal@calchub.example
            <br />
            Data removal aur legal queries ke liye.
          </p>
        </div>
      </div>

      <p className="text-sm text-muted-foreground">
        Please apna email address zaroor likhein taaki hum aapko reply kar sakein.
      </p>
    </div>
  );
}
