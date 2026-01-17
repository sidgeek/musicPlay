import { NextRequest, NextResponse } from 'next/server';
import { BaiduPanService } from '@/lib/baiduPanService';
import { Song } from '@/types/player';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const accessToken = searchParams.get('access_token');
  const dir = searchParams.get('dir') || '/音乐';

  if (!accessToken) {
    return NextResponse.json(
      { error: 'Missing access token' },
      { status: 401 }
    );
  }

  try {
    const baiduService = new BaiduPanService(accessToken);
    const files = await baiduService.getFileList(dir);

    const audioFiles = files.filter(file =>
      file.isdir === 0 && BaiduPanService.isAudioFile(file.server_filename)
    );

    console.log(`Found ${audioFiles.length} audio files`);

    const fsIds = audioFiles.map(file => file.fs_id);
    let downloadLinks: { dlink: string; fs_id: number }[] = [];

    if (fsIds.length > 0) {
      try {
        downloadLinks = await baiduService.getDownloadLink(fsIds);
        console.log('Download links:', downloadLinks);
      } catch (error) {
        console.error('Failed to get download links:', error);
      }
    }

    const songs: Song[] = audioFiles.map((file, index) => {
      const metadata = BaiduPanService.extractMetadataFromFilename(file.server_filename);
      const linkInfo = downloadLinks.find(link => link.fs_id === file.fs_id);

      // 使用代理 URL 而不是直接使用百度网盘的下载链接
      const audioUrl = linkInfo?.dlink
        ? `/api/baidu/stream?url=${encodeURIComponent(linkInfo.dlink)}&access_token=${accessToken}`
        : '';

      console.log(`Song: ${metadata.title}, audioUrl: ${audioUrl ? 'set' : 'empty'}`);

      return {
        id: file.fs_id.toString(),
        title: metadata.title,
        artist: metadata.artist,
        album: dir.split('/').pop() || '百度网盘',
        coverUrl: `https://picsum.photos/400?random=${index}`,
        audioUrl,
        duration: 0,
      };
    });

    return NextResponse.json({
      songs,
      total: songs.length,
      directory: dir
    });
  } catch (error) {
    console.error('Failed to get files:', error);
    return NextResponse.json(
      { error: 'Failed to get files from Baidu Pan' },
      { status: 500 }
    );
  }
}
