import { getSalaries, getCityById, clearResults, insertResults } from './database';
import type { EmployeeAverage, Result } from './types';

export async function calculateContributions(cityId: number): Promise<void> {
  const city = await getCityById(cityId);
  if (!city) throw new Error('City not found');

  const salaries = await getSalaries();
  const employeeAverages = computeEmployeeAverages(salaries);

  const results: Omit<Result, 'id'>[] = employeeAverages.map(emp => {
    const contributionBase = determineContributionBase(emp.avg_salary, city.base_min, city.base_max);
    const companyFee = contributionBase * city.rate;
    return {
      employee_name: emp.employee_name,
      avg_salary: emp.avg_salary,
      contribution_base: contributionBase,
      company_fee: companyFee,
    };
  });

  await clearResults();
  await insertResults(results);
}

function computeEmployeeAverages(salaries: { employee_name: string; salary_amount: number }[]): EmployeeAverage[] {
  const grouped: Record<string, number[]> = {};
  for (const s of salaries) {
    if (!grouped[s.employee_name]) grouped[s.employee_name] = [];
    grouped[s.employee_name].push(s.salary_amount);
  }
  return Object.entries(grouped).map(([name, amounts]) => ({
    employee_name: name,
    avg_salary: amounts.reduce((a, b) => a + b, 0) / amounts.length,
  }));
}

function determineContributionBase(avgSalary: number, baseMin: number, baseMax: number): number {
  if (avgSalary < baseMin) return baseMin;
  if (avgSalary > baseMax) return baseMax;
  return avgSalary;
}