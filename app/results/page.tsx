import ResultsTable from '@/components/ResultsTable';

export default function ResultsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">计算结果</h1>
        <ResultsTable />
        <div className="mt-4">
          <a href="/" className="text-blue-500 hover:underline">← 返回主页</a>
        </div>
      </div>
    </div>
  );
}