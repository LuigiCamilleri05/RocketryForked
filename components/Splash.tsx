"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

interface SplashProps {
  logoUrl?: string;
}

export default function Splash({ logoUrl }: SplashProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 700);
    return () => clearTimeout(t);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 bg-white z-50 flex items-center justify-center">
      {logoUrl ? (
        <div className="w-48 h-48 flex items-center justify-center">
          <Image src={logoUrl} alt="Rocketry Logo" width={192} height={192} className="object-contain" />
        </div>
      ) : (
        <div className="text-2xl font-semibold text-gray-900">Rocketry</div>
      )}
    </div>
  );
}
