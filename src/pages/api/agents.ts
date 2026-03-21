import type { APIRoute } from 'astro';
export const GET: APIRoute = () => {
  const agents = [
    { name: 'CEO', status: 'active', model: 'groq', sanity: 85 },
    { name: 'Developer', status: 'active', model: 'claude', sanity: 92 },
    { name: 'Monitor', status: 'idle', model: 'groq', sanity: 78 },
    { name: 'Research', status: 'standby', model: 'groq', sanity: 70 },
  ];
  return new Response(JSON.stringify({ agents }), {
    headers: { 'Content-Type': 'application/json' }
  });
};
