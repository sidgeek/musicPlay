import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const url = searchParams.get('url');
  const accessToken = searchParams.get('access_token');

  if (!url || !accessToken) {
    return new Response('Missing parameters', { status: 400 });
  }

  try {
    // 添加 access_token 到百度网盘的下载链接
    const downloadUrl = url.includes('?')
      ? `${url}&access_token=${accessToken}`
      : `${url}?access_token=${accessToken}`;

    console.log('Proxying audio from:', downloadUrl.substring(0, 100) + '...');

    // 请求百度网盘的音频文件
    const response = await fetch(downloadUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
        'Referer': 'https://pan.baidu.com'
      }
    });

    if (!response.ok) {
      console.error('Failed to fetch audio:', response.status, response.statusText);
      return new Response('Failed to fetch audio', { status: response.status });
    }

    // 获取音频数据
    const audioBuffer = await response.arrayBuffer();

    // 返回音频流，设置正确的 Content-Type
    return new Response(audioBuffer, {
      headers: {
        'Content-Type': response.headers.get('Content-Type') || 'audio/mpeg',
        'Content-Length': response.headers.get('Content-Length') || '',
        'Accept-Ranges': 'bytes',
        'Cache-Control': 'public, max-age=3600'
      }
    });
  } catch (error) {
    console.error('Error proxying audio:', error);
    return new Response('Internal server error', { status: 500 });
  }
}
