export interface BaiduFile {
  fs_id: number;
  path: string;
  server_filename: string;
  size: number;
  server_mtime: number;
  server_ctime: number;
  local_mtime: number;
  local_ctime: number;
  isdir: number;
  category: number;
  md5?: string;
  dlink?: string;
}

export interface BaiduFileListResponse {
  errno: number;
  guid_info: string;
  list: BaiduFile[];
  request_id: string;
}

export interface BaiduUserInfo {
  uk: number;
  baidu_name: string;
  netdisk_name: string;
  avatar_url: string;
  vip_type: number;
}

export interface BaiduTokenResponse {
  access_token: string;
  refresh_token: string;
  expires_in: number;
}
