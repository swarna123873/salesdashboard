// app/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-10">
      <h1 className="text-4xl font-bold mb-4">Sales Dashboard</h1>
      <p className="text-gray-600 mb-8">
        A simple Next.js 15 + Tailwind + Recharts Sales Dashboard
      </p>
      <Link
        href="/dashboard"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
      >
        Go to Dashboard
      </Link>
    </main>
  );
}

