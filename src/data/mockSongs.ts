import { Song, Playlist } from '@/types/player';

export const mockSongs: Song[] = [
  {
    id: '1',
    title: '晴天',
    artist: '周杰伦',
    album: '叶惠美',
    coverUrl: 'https://picsum.photos/400?random=1',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    duration: 269,
    lyric: `[00:00.00]晴天 - 周杰伦
[00:12.50]故事的小黄花
[00:15.80]从出生那年就飘着
[00:18.60]童年的荡秋千
[00:21.30]随记忆一直晃到现在
[00:24.80]Re So So Si Do Si La
[00:27.50]So La Si Si Si Si La Si La So
[00:31.00]吹着前奏望着天空
[00:33.50]我想起花瓣试着掉落
[00:37.00]为你翘课的那一天
[00:40.00]花落的那一天
[00:42.50]教室的那一间
[00:44.00]我怎么看不见
[00:46.50]消失的下雨天
[00:48.50]我好想再淋一遍`
  },
  {
    id: '2',
    title: '七里香',
    artist: '周杰伦',
    album: '七里香',
    coverUrl: 'https://picsum.photos/400?random=2',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: 298,
    lyric: `[00:00.00]七里香 - 周杰伦
[00:10.00]窗外的麻雀
[00:12.50]在电线杆上多嘴
[00:15.00]你说这一句
[00:17.50]很有夏天的感觉
[00:20.00]手中的铅笔
[00:22.50]在纸上来来回回
[00:25.00]我用几行字形容你
[00:27.50]是我的谁`
  },
  {
    id: '3',
    title: '简单爱',
    artist: '周杰伦',
    album: '范特西',
    coverUrl: 'https://picsum.photos/400?random=3',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    duration: 275,
    lyric: `[00:00.00]简单爱 - 周杰伦
[00:08.00]说不上为什么
[00:10.50]我变得很主动
[00:13.00]若爱上一个人
[00:15.50]什么都会值得去做
[00:18.00]我想大声宣布
[00:20.50]对你依依不舍
[00:23.00]连隔壁邻居都猜到
[00:25.50]我现在的感受`
  },
  {
    id: '4',
    title: '夜曲',
    artist: '周杰伦',
    album: '十一月的萧邦',
    coverUrl: 'https://picsum.photos/400?random=4',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    duration: 254,
    lyric: `[00:00.00]夜曲 - 周杰伦
[00:15.00]我在漫天风沙里
[00:18.00]望着你远去
[00:20.50]我竟悲伤的不能自己
[00:23.00]多盼能送君千里
[00:26.00]直到山穷水尽
[00:28.50]一生和你相依`
  },
  {
    id: '5',
    title: '稻香',
    artist: '周杰伦',
    album: '魔杰座',
    coverUrl: 'https://picsum.photos/400?random=5',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    duration: 223,
    lyric: `[00:00.00]稻香 - 周杰伦
[00:10.00]对这个世界如果你有太多的抱怨
[00:13.50]跌倒了就不敢继续往前走
[00:16.00]为什么人要这么的脆弱 堕落
[00:19.50]请你打开电视看看
[00:22.00]多少人为生命努力勇敢的走下去`
  },
  {
    id: '6',
    title: '青花瓷',
    artist: '周杰伦',
    album: '我很忙',
    coverUrl: 'https://picsum.photos/400?random=6',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    duration: 228,
    lyric: `[00:00.00]青花瓷 - 周杰伦
[00:12.00]素胚勾勒出青花笔锋浓转淡
[00:17.50]瓶身描绘的牡丹一如你初妆
[00:23.00]冉冉檀香透过窗心事我了然
[00:28.50]宣纸上走笔至此搁一半`
  },
  {
    id: '7',
    title: '告白气球',
    artist: '周杰伦',
    album: '周杰伦的床边故事',
    coverUrl: 'https://picsum.photos/400?random=7',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
    duration: 206,
    lyric: `[00:00.00]告白气球 - 周杰伦
[00:08.00]塞纳河畔 左岸的咖啡
[00:11.50]我手一杯 品尝你的美
[00:15.00]留下唇印的嘴
[00:18.50]花店玫瑰 名字写错谁
[00:22.00]告白气球 风吹到对街
[00:25.50]微笑在天上飞`
  },
  {
    id: '8',
    title: '等你下课',
    artist: '周杰伦',
    album: '最伟大的作品',
    coverUrl: 'https://picsum.photos/400?random=8',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    duration: 268,
    lyric: `[00:00.00]等你下课 - 周杰伦
[00:10.00]你住的 巷子里 我租了一间公寓
[00:13.50]为了想与你不期而遇
[00:17.00]高中三年 我为什么 为什么不好好读书
[00:21.50]没考上跟你一样的大学`
  }
];

export const defaultPlaylist: Playlist = {
  id: 'default',
  name: '我的歌单',
  songs: mockSongs,
  coverUrl: 'https://picsum.photos/400?random=playlist'
};
