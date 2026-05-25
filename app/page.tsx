import NavCard from '@/components/NavCard';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-2xl w-full px-6">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          五险一金计算器
        </h1>
        <div className="flex flex-col gap-6">
          <NavCard
            title="数据上传"
            description="上传城市社保标准和员工工资数据，执行计算"
            href="/upload"
          />
          <NavCard
            title="结果查询"
            description="查看已计算的五险一金缴纳结果"
            href="/results"
          />
        </div>
      </div>
    </div>
  );
}