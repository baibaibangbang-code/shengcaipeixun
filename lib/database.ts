import { createClient } from '@supabase/supabase-js';
import type { City, Salary, Result } from './types';

const getSupabase = () => {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
  return createClient(supabaseUrl, supabaseAnonKey);
};

export async function getCities(): Promise<City[]> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('cities')
    .select('*')
    .order('city_name');
  if (error) throw error;
  return data || [];
}

export async function getCityById(id: number): Promise<City | null> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('cities')
    .select('*')
    .eq('id', id)
    .single();
  if (error) throw error;
  return data;
}

export async function getSalaries(): Promise<Salary[]> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('salaries')
    .select('*')
    .order('employee_name');
  if (error) throw error;
  return data || [];
}

export async function insertSalaries(salaries: Omit<Salary, 'id'>[]): Promise<void> {
  const supabase = getSupabase();
  const { error } = await supabase
    .from('salaries')
    .insert(salaries);
  if (error) throw error;
}

export async function insertCities(cities: Omit<City, 'id'>[]): Promise<void> {
  const supabase = getSupabase();
  const { error } = await supabase
    .from('cities')
    .insert(cities);
  if (error) throw error;
}

export async function getResults(): Promise<Result[]> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('results')
    .select('*')
    .order('employee_name');
  if (error) throw error;
  return data || [];
}

export async function clearResults(): Promise<void> {
  const supabase = getSupabase();
  const { error } = await supabase
    .from('results')
    .delete()
    .neq('id', 0);
  if (error) throw error;
}

export async function insertResults(results: Omit<Result, 'id'>[]): Promise<void> {
  const supabase = getSupabase();
  const { error } = await supabase
    .from('results')
    .insert(results);
  if (error) throw error;
}