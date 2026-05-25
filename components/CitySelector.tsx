'use client';

import { useEffect, useState } from 'react';
import type { City } from '@/lib/types';

interface CitySelectorProps {
  value: number | null;
  onChange: (id: number | null) => void;
}

export default function CitySelector({ value, onChange }: CitySelectorProps) {
  const [cities, setCities] = useState<City[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCities() {
      try {
        const res = await fetch('/api/cities');
        const data = await res.json();
        setCities(data);
      } catch (e) {
        console.error('Failed to fetch cities', e);
      } finally {
        setLoading(false);
      }
    }
    fetchCities();
  }, []);

  if (loading) return <select className="border rounded px-3 py-2"><option>加载中...</option></select>;

  return (
    <select
      value={value ?? ''}
      onChange={e => onChange(e.target.value ? Number(e.target.value) : null)}
      className="border rounded px-3 py-2 w-full"
    >
      <option value="">请选择城市</option>
      {cities.map(city => (
        <option key={city.id} value={city.id}>
          {city.city_name} ({city.year})
        </option>
      ))}
    </select>
  );
}