import { NextResponse } from 'next/server';

export async function GET() {
  const appKey = process.env.BAIDU_APP_KEY;
  const redirectUri = process.env.BAIDU_REDIRECT_URI;

  if (!appKey || !redirectUri) {
    return NextResponse.json(
      { error: 'Missing Baidu configuration' },
      { status: 500 }
    );
  }

  const params = new URLSearchParams({
    response_type: 'code',
    client_id: appKey,
    redirect_uri: redirectUri,
    scope: 'basic,netdisk',
    display: 'popup'
  });

  const authUrl = `https://openapi.baidu.com/oauth/2.0/authorize?${params.toString()}`;

  return NextResponse.redirect(authUrl);
}
