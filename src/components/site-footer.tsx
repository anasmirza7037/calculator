import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t bg-muted/30">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <p className="text-base font-semibold">CalcHub</p>
          <p className="mt-2 max-w-xs text-sm text-muted-foreground">
            Free online calculators — health, finance, maths, geometry aur
            conversion ke liye. Har calculator free aur bina sign-up.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold">Popular Calculators</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link href="/calculators/bmi-calculator" className="hover:text-foreground">
                BMI Calculator
              </Link>
            </li>
            <li>
              <Link href="/calculators/emi-calculator" className="hover:text-foreground">
                Loan EMI Calculator
              </Link>
            </li>
            <li>
              <Link href="/calculators/percentage-calculator" className="hover:text-foreground">
                Percentage Calculator
              </Link>
            </li>
            <li>
              <Link href="/calculators/age-calculator" className="hover:text-foreground">
                Age Calculator
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold">Legal</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link href="/about" className="hover:text-foreground">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-foreground">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="hover:text-foreground">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-foreground">
                Terms of Use
              </Link>
            </li>
            <li>
              <Link href="/disclaimer" className="hover:text-foreground">
                Disclaimer
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t px-4 py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} CalcHub. All rights reserved.
      </div>
    </footer>
  );
}
