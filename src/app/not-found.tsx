import Link from "next/link";

export default function NotFound() {
  return <main className="flex min-h-screen items-center justify-center bg-[#090b0c] px-6 text-center text-white"><div><p className="mb-4 text-xs tracking-[.2em] text-lime">404 / PAGE NOT FOUND</p><h1 className="text-5xl font-semibold tracking-tight">This page isn’t here.</h1><p className="mt-4 text-white/50">The page you’re looking for may have moved.</p><Link className="mt-8 inline-block rounded-full bg-lime px-6 py-3 text-sm font-bold text-black" href="/">Return home</Link></div></main>;
}
