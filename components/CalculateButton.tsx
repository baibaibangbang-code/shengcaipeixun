'use client';

import { useState } from 'react';

interface CalculateButtonProps {
  cityId: number | null;
  onCalculate: () => Promise<void>;
}

export default function CalculateButton({ cityId, onCalculate }: CalculateButtonProps) {
  const [calculating, setCalculating] = useState(false);

  const handleClick = async () => {
    if (!cityId) return;
    setCalculating(true);
    try {
      await onCalculate();
    } finally {
      setCalculating(false);
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={!cityId || calculating}
      className={`px-6 py-2 rounded font-medium ${
        cityId && !calculating
          ? 'bg-green-500 text-white hover:bg-green-600'
          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
      }`}
    >
      {calculating ? '计算中...' : '执行计算并存储结果'}
    </button>
  );
}