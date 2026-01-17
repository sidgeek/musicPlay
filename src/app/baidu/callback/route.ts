import { NextRequest, NextResponse } from 'next/server';
import { BaiduPanService } from '@/lib/baiduPanService';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const code = searchParams.get('code');

  if (!code) {
    return NextResponse.redirect(new URL('/?error=no_code', request.url));
  }

  try {
    const tokenData = await BaiduPanService.exchangeCodeForToken(code);

    const baiduService = new BaiduPanService(tokenData.access_token);
    const userInfo = await baiduService.getUserInfo();

    const redirectUrl = new URL('/', request.url);
    redirectUrl.searchParams.set('access_token', tokenData.access_token);
    redirectUrl.searchParams.set('refresh_token', tokenData.refresh_token);
    redirectUrl.searchParams.set('user_name', userInfo.netdisk_name || userInfo.baidu_name);

    return NextResponse.redirect(redirectUrl);
  } catch (error) {
    console.error('Baidu OAuth Error:', error);
    return NextResponse.redirect(
      new URL('/?error=auth_failed', request.url)
    );
  }
}
