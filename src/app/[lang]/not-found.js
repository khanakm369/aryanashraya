import Link from "next/link";

export default function NotFound() {
  return (
    <div className="px-5 py-24 text-center">
      <h1 className="text-3xl font-bold">404: This page does not exist.</h1>
      <Link href="/en" className="mt-4 inline-block font-semibold text-arch underline">Go to the home page</Link>
    </div>
  );
}
