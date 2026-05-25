-- ============================================
-- 五险一金计算器 - Supabase 数据库建表SQL
-- ============================================

-- 1. cities 表 (城市社保标准表)
CREATE TABLE IF NOT EXISTS cities (
  id SERIAL PRIMARY KEY,
  city_name TEXT NOT NULL,
  year TEXT NOT NULL,
  base_min INTEGER NOT NULL,
  base_max INTEGER NOT NULL,
  rate FLOAT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. salaries 表 (员工工资表)
CREATE TABLE IF NOT EXISTS salaries (
  id SERIAL PRIMARY KEY,
  employee_id TEXT NOT NULL,
  employee_name TEXT NOT NULL,
  month TEXT NOT NULL,
  salary_amount INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. results 表 (计算结果表)
CREATE TABLE IF NOT EXISTS results (
  id SERIAL PRIMARY KEY,
  employee_name TEXT NOT NULL,
  avg_salary FLOAT NOT NULL,
  contribution_base FLOAT NOT NULL,
  company_fee FLOAT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- RLS (Row Level Security) 策略
-- ============================================

-- 启用 RLS
ALTER TABLE cities ENABLE ROW LEVEL SECURITY;
ALTER TABLE salaries ENABLE ROW LEVEL SECURITY;
ALTER TABLE results ENABLE ROW LEVEL SECURITY;

-- 公开所有表的读取权限
CREATE POLICY "Allow public read access" ON cities FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON salaries FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON results FOR SELECT USING (true);

-- 公开所有表的写入权限
CREATE POLICY "Allow public insert access" ON cities FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public insert access" ON salaries FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public insert access" ON results FOR INSERT WITH CHECK (true);

-- results 表需要支持删除和更新 (覆盖模式)
CREATE POLICY "Allow public delete access" ON results FOR DELETE USING (true);

-- ============================================
-- 示例数据
-- ============================================

-- 插入佛山社保标准
INSERT INTO cities (city_name, year, base_min, base_max, rate) VALUES
  ('佛山', '2024', 4000, 25000, 0.15);

-- 插入示例员工工资数据
INSERT INTO salaries (employee_id, employee_name, month, salary_amount) VALUES
  ('E001', '张三', '202401', 8000),
  ('E001', '张三', '202402', 8500),
  ('E001', '张三', '202403', 8200),
  ('E001', '张三', '202404', 8300),
  ('E002', '李四', '202401', 12000),
  ('E002', '李四', '202402', 12500),
  ('E002', '李四', '202403', 11800),
  ('E002', '李四', '202404', 13000);