import { BaiduFile, BaiduFileListResponse, BaiduUserInfo, BaiduTokenResponse } from '@/types/baidu';

const BAIDU_API_BASE = 'https://pan.baidu.com/rest/2.0/xpan';
const BAIDU_OAUTH_BASE = 'https://openapi.baidu.com/oauth/2.0';

export class BaiduPanService {
  private accessToken: string;

  constructor(accessToken: string) {
    this.accessToken = accessToken;
  }

  async getFileList(dir: string = '/'): Promise<BaiduFile[]> {
    try {
      const params = new URLSearchParams({
        method: 'list',
        access_token: this.accessToken,
        dir: dir,
        order: 'name',
        limit: '1000',
        web: '1',
        folder: '0'
      });

      const response = await fetch(`${BAIDU_API_BASE}/file?${params.toString()}`);
      const data: BaiduFileListResponse = await response.json();

      if (data.errno !== 0) {
        throw new Error(`Baidu API Error: ${data.errno}`);
      }

      return data.list || [];
    } catch (error) {
      console.error('Failed to get file list:', error);
      throw error;
    }
  }

  async getUserInfo(): Promise<BaiduUserInfo> {
    try {
      const params = new URLSearchParams({
        method: 'uinfo',
        access_token: this.accessToken
      });

      const response = await fetch(`${BAIDU_API_BASE}/nas?${params.toString()}`);
      const data = await response.json();

      if (!data || !data.uk) {
        throw new Error('Failed to get user info');
      }

      return data;
    } catch (error) {
      console.error('Failed to get user info:', error);
      throw error;
    }
  }

  async getDownloadLink(fsIds: number[]): Promise<{ dlink: string; fs_id: number }[]> {
    try {
      const params = new URLSearchParams({
        method: 'filemetas',
        access_token: this.accessToken,
        fsids: JSON.stringify(fsIds),
        dlink: '1'
      });

      const response = await fetch(`${BAIDU_API_BASE}/multimedia?${params.toString()}`);
      const data = await response.json();

      if (data.errno !== 0) {
        throw new Error(`Baidu API Error: ${data.errno}`);
      }

      return data.list || [];
    } catch (error) {
      console.error('Failed to get download link:', error);
      throw error;
    }
  }

  static async exchangeCodeForToken(code: string): Promise<BaiduTokenResponse> {
    const params = new URLSearchParams({
      grant_type: 'authorization_code',
      code: code,
      client_id: process.env.BAIDU_APP_KEY!,
      client_secret: process.env.BAIDU_SECRET_KEY!,
      redirect_uri: process.env.BAIDU_REDIRECT_URI!
    });

    const response = await fetch(`${BAIDU_OAUTH_BASE}/token?${params.toString()}`);
    const data = await response.json();

    if (data.error) {
      throw new Error(`OAuth Error: ${data.error_description || data.error}`);
    }

    return data;
  }

  static isAudioFile(filename: string): boolean {
    const audioExtensions = ['.mp3', '.flac', '.wav', '.m4a', '.aac', '.ogg', '.wma', '.ape'];
    const ext = filename.toLowerCase().substring(filename.lastIndexOf('.'));
    return audioExtensions.includes(ext);
  }

  static extractMetadataFromFilename(filename: string): { title: string; artist: string } {
    const nameWithoutExt = filename.substring(0, filename.lastIndexOf('.'));

    const patterns = [
      /^(.+?)\s*-\s*(.+)$/,
      /^(.+?)\s+by\s+(.+)$/i,
    ];

    for (const pattern of patterns) {
      const match = nameWithoutExt.match(pattern);
      if (match) {
        return {
          artist: match[1].trim(),
          title: match[2].trim()
        };
      }
    }

    return {
      title: nameWithoutExt,
      artist: '未知艺术家'
    };
  }
}
