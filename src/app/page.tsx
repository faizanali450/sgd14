"use client";
import Image from "next/image";

export default function Home() {
  return (
    <section className="text-center space-y-4">
      <h1 className="text-4xl font-bold">Welcome to My Site</h1>
      <img
        src="zaynmalik.jpg"
        alt="Nature"
        width={600}
        height={300}
        className="rounded-2xl shadow"
      />
      <p className="text-lg">This is the home page of our Next.js 15 project.</p>
    </section>
  );
}
