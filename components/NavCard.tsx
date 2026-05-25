'use client';

import Link from 'next/link';

interface NavCardProps {
  title: string;
  description: string;
  href: string;
}

export default function NavCard({ title, description, href }: NavCardProps) {
  return (
    <Link href={href}>
      <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">{title}</h2>
        <p className="text-gray-600">{description}</p>
      </div>
    </Link>
  );
}