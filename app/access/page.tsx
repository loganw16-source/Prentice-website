import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ACCESS_COOKIE, accessToken, passwordMatches } from "@/lib/auth";

export const metadata: Metadata = { title: "Enter" };

export default async function AccessPage({ searchParams }: { searchParams: Promise<{ error?: string; from?: string }> }) {
  const params = await searchParams;
  const destination = params.from?.startsWith("/") && !params.from.startsWith("//") ? params.from : "/";

  async function unlock(formData: FormData) {
    "use server";
    const password = String(formData.get("password") ?? "");
    const destination = String(formData.get("from") ?? "/");

    if (!passwordMatches(password)) {
      redirect(`/access?error=1&from=${encodeURIComponent(destination)}`);
    }

    const token = accessToken();
    if (!token) redirect("/access?error=config");

    const cookieStore = await cookies();
    cookieStore.set(ACCESS_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 30,
      path: "/",
    });
    redirect(destination.startsWith("/") && !destination.startsWith("//") ? destination : "/");
  }

  return <main className="access-page">
    <section className="access-card">
      <div className="brand access-brand"><span className="brand-mark">P</span><span>PRENTICE CUP</span></div>
      <div className="eyebrow">Private preview</div>
      <h1>Enter the<br/><em>clubhouse.</em></h1>
      <p>This site is password protected. Enter the shared password to continue.</p>
      <form action={unlock}>
        <input type="hidden" name="from" value={destination}/>
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" autoFocus required aria-describedby={params.error ? "access-error" : undefined}/>
        {params.error === "1" && <p className="form-error" id="access-error" role="alert">That password isn’t correct. Please try again.</p>}
        {params.error === "config" && <p className="form-error" id="access-error" role="alert">Site access has not been configured. Contact the site owner.</p>}
        <button className="button dark" type="submit">Enter site <span>↗</span></button>
      </form>
    </section>
    <div className="access-art" aria-hidden="true"><div className="access-ball">P</div><span>STRENGTH IN NUMBERS · STRENGTH IN NUMBERS ·</span></div>
  </main>;
}
