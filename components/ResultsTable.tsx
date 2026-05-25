'use client';

import { useEffect, useState } from 'react';
import type { Result } from '@/lib/types';

export default function ResultsTable() {
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchResults() {
      try {
        const res = await fetch('/api/results');
        const data = await res.json();
        setResults(data);
      } catch (e) {
        console.error('Failed to fetch results', e);
      } finally {
        setLoading(false);
      }
    }
    fetchResults();
  }, []);

  if (loading) return <div className="text-gray-600">加载中...</div>;

  if (results.length === 0) {
    return <div className="text-gray-500">暂无计算结果，请先上传数据并执行计算。</div>;
  }

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <table className="min-w-full">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">员工姓名</th>
            <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">年度月平均工资</th>
            <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">缴费基数</th>
            <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">公司缴纳金额</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {results.map((result) => (
            <tr key={result.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 text-gray-800">{result.employee_name}</td>
              <td className="px-6 py-4 text-right text-gray-600">¥{result.avg_salary.toFixed(2)}</td>
              <td className="px-6 py-4 text-right text-gray-600">¥{result.contribution_base.toFixed(2)}</td>
              <td className="px-6 py-4 text-right text-gray-800 font-medium">¥{result.company_fee.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}