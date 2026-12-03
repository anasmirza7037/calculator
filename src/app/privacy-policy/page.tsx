import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — CalcHub",
  description:
    "CalcHub ki privacy policy — hum aapka data kaise collect karte hain, cookies, Google AdSense aur aapke rights.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-5 px-4 py-10 text-sm">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        Privacy Policy
      </h1>
      <p className="text-muted-foreground">
        Last updated: {new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
      </p>
      <p>
        CalcHub ("hum", "hamara site") aapki privacy ka dhyan rakhta hai. Yeh policy
        batata hai ki aap hamari website use karte waqt koi information kaise
        collect, use aur share hoti hai.
      </p>

      <h2 className="text-lg font-semibold">1. Hum kaunsa data collect karte hain</h2>
      <p className="text-muted-foreground">
        Hamare calculators browser ke andar hi chalti hain. Aap jo values daalte
        hain woh humari servers par store, log ya transmit nahi hoti — sab kuch aapke
        device par process hota hai. Hum koi personal information (naam, email,
        phone number) collect nahi karte kyunki site par login ya sign-up system nahi
        hai.
      </p>

      <h2 className="text-lg font-semibold">2. Cookies aur local storage</h2>
      <p className="text-muted-foreground">
        Site kuch non-personal cookies ya browser storage use kar sakta hai —
        jaise aapki language preference ya theme. Aap apne browser settings se
        inhe kabhi bhi delete kar sakte hain.
      </p>

      <h2 className="text-lg font-semibold">3. Advertising aur Google AdSense</h2>
      <p className="text-muted-foreground">
        Hamari website par third-party advertising networks, jaise Google AdSense,
        ke ads display kiye jaate hain. Google ek third-party vendor ke roop mein
        cookies use karta hai aur         aapke ad se related browsing activity us ad par
        aayi ho to information collect karta hai.
      </p>
      <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
        <li>
          Google ki ad personalization cookies{" "}
          <a
            href="https://policies.google.com/technologies/ads"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            Google Ads Settings
          </a>{" "}
          par manage kar sakte hain.
        </li>
        <li>
          Opt-out:{" "}
          <a
            href="https://www.aboutads.info/choices/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            aboutads.info
          </a>{" "}
          ya{" "}
          <a
            href="https://www.youronlinechoices.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            youronlinechoices.com
          </a>
        </li>
        <li>
          Third-party vendor cookies ke liye{" "}
          <a
            href="https://policies.google.com/technologies/partner-sites"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            Google partner sites policy
          </a>{" "}
          dekhein.
        </li>
      </ul>

      <h2 className="text-lg font-semibold">4. Log data</h2>
      <p className="text-muted-foreground">
        Jaise har website, humara host (Vercel) technical data collect karta hai —
        IP address, browser type, pages visit kiye, referrer aur timestamps. Yeh
        data security aur site performance dekhne ke liye use hota hai.
      </p>

      <h2 className="text-lg font-semibold">5. Data sharing</h2>
      <p className="text-muted-foreground">
        Hum aapka data bechna nahi chahte. Data sirf hosting provider aur
        advertising partners ke saath share hota hai, aur wahi apni apni privacy
        policy ke anusaar use karte hain.
      </p>

      <h2 className="text-lg font-semibold">6. Aapke rights</h2>
      <p className="text-muted-foreground">
        GDPR/CCPA ke anusaar aap apna data access, correction ya deletion maang
        sakte hain. Iske liye humein{" "}
        <a href="/contact" className="text-primary hover:underline">
          contact
        </a>{" "}
        karein.
      </p>

      <h2 className="text-lg font-semibold">7. Changes</h2>
      <p className="text-muted-foreground">
        Kabhi bhi hum is policy ko update kar sakte hain. Updated date upar
        dikhti rahegi.
      </p>
    </article>
  );
}
