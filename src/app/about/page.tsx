import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About CalcHub — Our Story & Mission",
  description:
    "CalcHub ka mission — free, accurate aur fast online calculators, bina kisi login ke. Team, purpose aur humari approach jaanein.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-6 px-4 py-10">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">About CalcHub</h1>
      <p className="text-muted-foreground">
        CalcHub ek free online calculator website hai jahan aap health, finance,
        maths, geometry, conversion aur content tools ke liye turant accurate
        results pa sakte hain — bina sign-up ke.
      </p>

      <h2 className="text-xl font-semibold">Hamari mission</h2>
      <p className="text-sm text-muted-foreground">
        Aaj kal calculations ke liye alag-alag websites par jaana padta hai aur har
        jagah ads, pop-ups aur sign-up forms milte hain. CalcHub is problem ka
        simple solution hai: ek saaf, tez aur bilkul free platform jahan har
        calculator ka apna permanent page ho, taaki aap usse bookmark ya share kar
        sakein.
      </p>

      <h2 className="text-xl font-semibold">Hum kaise kaam karte hain</h2>
      <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
        <li>Har formula standard mathematical aur financial convention par based hai.</li>
        <li>Results aapke inputs change karte hi turant update hote hain.</li>
        <li>Hum aapka koi personal data collect, store ya sell nahi karte.</li>
        <li>Site mobile-friendly, fast-loading aur accessible hai.</li>
      </ul>

      <h2 className="text-xl font-semibold">Hamari team</h2>
      <p className="text-sm text-muted-foreground">
        CalcHub ek chhoti independent team hai jo maths, finance aur web
        development mein kaam karti hai. Hume lagta hai ki reliable tools dene
        ke liye sirf accuracy chahiye, extra features nahi.
      </p>

      <h2 className="text-xl font-semibold">Feedback</h2>
      <p className="text-sm text-muted-foreground">
        Kisi calculator mein koi dikkat ya koi naya calculator chahiye to{" "}
        <a href="/contact" className="text-primary hover:underline">
          Contact page
        </a>{" "}
        par humse baat karein — hum har feedback implement karne ki koshish karte
        hain.
      </p>
    </article>
  );
}
