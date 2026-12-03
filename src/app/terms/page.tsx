import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use — CalcHub",
  description: "CalcHub ke istemaal ke sharte — sahi upyog, intellectual property aur liability.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-5 px-4 py-10 text-sm">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        Terms of Use
      </h1>
      <p className="text-muted-foreground">
        CalcHub use karke aap in sharton se maane ho rahe hain. Site ka upyog karte
        waqt yeh padhna zaroori hai.
      </p>

      <h2 className="text-lg font-semibold">1. Site ka upyog</h2>
      <p className="text-muted-foreground">
        Website ka upyog personal aur non-commercial purpose ke liye hai. Aap
        results ko apne project, blog ya social media par share kar sakte hain.
      </p>

      <h2 className="text-lg font-semibold">2. Accuracy</h2>
      <p className="text-muted-foreground">
        Har calculator standard formulas par based hai, lekin results aapke inputs
        par depend hote hain. Financial, medical ya legal decisions se pehle
        qualified professional se consult zaroor karein.
      </p>

      <h2 className="text-lg font-semibold">3. Intellectual property</h2>
      <p className="text-muted-foreground">
        Website ka content, layout, logo aur code CalcHub ki property hai. Bina
        permission ke copy karna allowed nahi hai.
      </p>

      <h2 className="text-lg font-semibold">4. Advertising</h2>
      <p className="text-muted-foreground">
        Site par third-party advertisements display hoti hain. Hum un advertisers
        ke content ya products ke liye responsible nahi hain.
      </p>

      <h2 className="text-lg font-semibold">5. Liability</h2>
      <p className="text-muted-foreground">
        Site "as is" basis par provide kiya jata hai. Hum kisi bhi loss ya damage
        ke liye liable nahi hain jo website ke upyog se hua ho.
      </p>

      <h2 className="text-lg font-semibold">6. Changes</h2>
      <p className="text-muted-foreground">
        Hum kabhi bhi yeh terms update kar sakte hain. Continued use ka matlab hai
        ki aap updated terms accept karte hain.
      </p>
    </article>
  );
}
