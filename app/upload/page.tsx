'use client';

import { useState } from 'react';
import CitySelector from '@/components/CitySelector';
import DataUploader from '@/components/DataUploader';
import CalculateButton from '@/components/CalculateButton';
import { generateTemplate, parseExcelFile } from '@/lib/excel';

export default function UploadPage() {
  const [cityId, setCityId] = useState<number | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleUpload = async (file: File) => {
    try {
      const { cities, salaries } = await parseExcelFile(file);

      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cities, salaries }),
      });
      const data = await res.json();

      if (res.ok) {
        setMessage({ type: 'success', text: `上传成功！城市: ${data.citiesCount}条, 工资: ${data.salariesCount}条` });
      } else {
        setMessage({ type: 'error', text: data.error || '上传失败' });
      }
    } catch (err) {
      setMessage({ type: 'error', text: '文件解析失败' });
    }
  };

  const handleCalculate = async () => {
    if (!cityId) return;
    const res = await fetch('/api/calculate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cityId }),
    });

    if (res.ok) {
      setMessage({ type: 'success', text: '计算完成！可前往结果页面查看' });
    } else {
      const data = await res.json();
      setMessage({ type: 'error', text: data.error || '计算失败' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-xl mx-auto px-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">数据上传与计算</h1>

        <div className="bg-white rounded-lg shadow p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">选择城市</label>
            <CitySelector value={cityId} onChange={setCityId} />
          </div>

          <div className="flex gap-4">
            <button
              onClick={generateTemplate}
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
            >
              下载 Excel 模板
            </button>
            <DataUploader onUpload={handleUpload} />
          </div>

          <div className="pt-4 border-t">
            <CalculateButton cityId={cityId} onCalculate={handleCalculate} />
          </div>

          {message && (
            <div className={`p-4 rounded ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
              {message.text}
            </div>
          )}
        </div>

        <div className="mt-4">
          <a href="/" className="text-blue-500 hover:underline">← 返回主页</a>
        </div>
      </div>
    </div>
  );
}