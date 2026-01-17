import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const accessToken = searchParams.get('access_token');
  const dir = searchParams.get('dir') || '/music';

  if (!accessToken) {
    return NextResponse.json({ error: 'Missing access token' }, { status: 401 });
  }

  try {
    // 获取目录列表
    const listUrl = `https://pan.baidu.com/rest/2.0/xpan/file?method=list&access_token=${accessToken}&dir=${encodeURIComponent(dir)}&order=name&limit=1000`;

    const response = await fetch(listUrl);
    const data = await response.json();

    if (data.errno !== 0) {
      return NextResponse.json({ error: 'Failed to fetch directory list', details: data }, { status: 400 });
    }

    // 分离目录和文件
    const directories = data.list.filter((item: any) => item.isdir === 1);
    const audioFiles = data.list.filter((item: any) => {
      if (item.isdir === 1) return false;
      const ext = item.path.substring(item.path.lastIndexOf('.')).toLowerCase();
      return ['.mp3', '.flac', '.wav', '.m4a', '.aac', '.ogg', '.wma'].includes(ext);
    });

    // 构建歌单列表
    const playlists = [
      // 默认歌单（当前目录下的音频文件）
      {
        id: 'default',
        name: '默认歌单',
        path: dir,
        songCount: audioFiles.length,
        isDefault: true
      },
      // 子目录歌单
      ...directories.map((dirItem: any) => ({
        id: dirItem.fs_id.toString(),
        name: dirItem.server_filename,
        path: dirItem.path,
        songCount: 0, // 需要单独请求才能知道数量
        isDefault: false
      }))
    ];

    return NextResponse.json({ playlists });
  } catch (error) {
    console.error('Error fetching playlists:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
