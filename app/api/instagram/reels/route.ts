import { NextResponse } from 'next/server';
export const dynamic = 'force-dynamic';
type Media = { id: string; caption?: string; media_type?: string; media_product_type?: string; media_url?: string; thumbnail_url?: string; permalink: string; timestamp: string };
export async function GET() {
  const token = process.env.META_ACCESS_TOKEN;
  const account = process.env.INSTAGRAM_ACCOUNT_ID;
  const version = process.env.META_API_VERSION;
  if (!token || !account || !version) return NextResponse.json({ error: 'Instagram no configurado' }, { status: 503 });
  try {
    const url = new URL(`https://graph.facebook.com/${version}/${account}/media`);
    url.searchParams.set('fields', 'id,caption,media_type,media_product_type,media_url,thumbnail_url,permalink,timestamp');
    url.searchParams.set('limit', '50');
    const response = await fetch(url, { headers: { Authorization: `Bearer ${token}` }, next: { revalidate: 900 } });
    if (!response.ok) return NextResponse.json({ error: 'Instagram no disponible' }, { status: 502 });
    const result = await response.json() as { data?: Media[] };
    const reels = (result.data ?? []).filter(m => m.media_product_type === 'REELS' && m.media_type === 'VIDEO').sort((a,b) => Date.parse(b.timestamp)-Date.parse(a.timestamp)).slice(0, 15).map(({id,caption,media_url,thumbnail_url,permalink,timestamp}) => ({id,caption,media_url,thumbnail_url,permalink,timestamp}));
    return NextResponse.json({ reels }, { headers: { 'Cache-Control': 'public, s-maxage=900, stale-while-revalidate=60' } });
  } catch { return NextResponse.json({ error: 'Instagram no disponible' }, { status: 502 }); }
}
