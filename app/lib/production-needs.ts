/** The settings the live site cannot work without: prices and every form read the database. Names only, never a value. */
export function missingForProduction(env: Record<string, string | undefined>): string[] {
  if (env.VERCEL_ENV !== 'production') return [];
  return [
    ...(env.SUPABASE_URL || env.NEXT_PUBLIC_SUPABASE_URL ? [] : ['SUPABASE_URL']),
    ...(env.SUPABASE_SERVICE_ROLE_KEY ? [] : ['SUPABASE_SERVICE_ROLE_KEY']),
  ];
}
