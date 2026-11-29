export type WorkKind = 'web' | 'tool' | 'miniapp' | 'app';

export interface Work {
  /** 名称 */
  name: string;
  /** 一句话说明 */
  desc: string;
  /** 形态 */
  kind: WorkKind;
  /** 线上地址或代码仓库；没有填 null */
  url: string | null;
  /** 是否作为首页 Bento 大卡片展示（最多一个） */
  feature?: boolean;
}

export const kindLabel: Record<WorkKind, string> = {
  web: '网站',
  tool: '工具',
  miniapp: '小程序',
  app: 'App',
};

/**
 * 作品清单。陆续补充，删除本条注释前请保持数组可编译。
 */
export const works: Work[] = [
  {
    name: 'PDF Craft Studio',
    desc: '浏览器端 PDF 工具站，合并、拆分、解锁，文件不出本地。',
    kind: 'tool',
    url: 'https://pdf-craft-studio.pages.dev',
    feature: true,
  },
  {
    name: 'AI 观察',
    desc: 'AI 模型与工具的观察笔记和导航站。',
    kind: 'web',
    url: 'https://aiti.im',
  },
  {
    name: '艾戈',
    desc: '关于 AI 模型与工具的个人博客。',
    kind: 'web',
    url: 'https://aige.lol',
  },
];
