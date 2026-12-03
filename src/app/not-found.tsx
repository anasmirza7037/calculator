import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 px-4 py-24 text-center">
      <p className="text-6xl font-bold">404</p>
      <h1 className="text-xl font-semibold">Yeh page nahi mila</h1>
      <p className="text-sm text-muted-foreground">
        Jo aap dhoondh rahe hain woh shayad move ya delete ho gaya. Neeche se apna
        calculator chunein.
      </p>
      <Link
        href="/calculators"
        className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
      >
        Sabhi calculators dekhein
      </Link>
    </div>
  );
}
