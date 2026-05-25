'use client';

import * as XLSX from 'xlsx';

export interface ExcelData {
  cities: { city_name: string; year: string; base_min: number; base_max: number; rate: number }[];
  salaries: { employee_id: string; employee_name: string; month: string; salary_amount: number }[];
}

export async function parseExcelFile(file: File): Promise<ExcelData> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });

        const cities: ExcelData['cities'] = [];
        const salaries: ExcelData['salaries'] = [];

        for (const sheetName of workbook.SheetNames) {
          const sheet = workbook.Sheets[sheetName];
          const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet);

          for (const row of rows) {
            if ('city_name' in row && 'year' in row) {
              cities.push({
                city_name: String(row.city_name),
                year: String(row.year),
                base_min: Number(row.base_min),
                base_max: Number(row.base_max),
                rate: Number(row.rate),
              });
            } else if ('employee_id' in row && 'employee_name' in row && 'month' in row) {
              salaries.push({
                employee_id: String(row.employee_id),
                employee_name: String(row.employee_name),
                month: String(row.month),
                salary_amount: Number(row.salary_amount),
              });
            }
          }
        }

        resolve({ cities, salaries });
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsArrayBuffer(file);
  });
}

export function generateTemplate(): void {
  const citiesSheet = [
    { city_name: '佛山', year: '2024', base_min: 4000, base_max: 25000, rate: 0.15 },
  ];

  const salariesSheet = [
    { employee_id: 'E001', employee_name: '张三', month: '202401', salary_amount: 8000 },
    { employee_id: 'E001', employee_name: '张三', month: '202402', salary_amount: 8500 },
    { employee_id: 'E001', employee_name: '张三', month: '202403', salary_amount: 8200 },
  ];

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(citiesSheet), 'cities');
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(salariesSheet), 'salaries');
  XLSX.writeFile(wb, 'template.xlsx');
}