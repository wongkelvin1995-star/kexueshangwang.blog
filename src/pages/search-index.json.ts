import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import brands from '@/data/brands.json';
import clients from '@/data/client-metadata.json';
import keywordMap from '@/data/keyword-map.json';

export const GET: APIRoute = async () => {
  const articles = await getCollection('articles', ({ data }) => !data.draft);

  const items: Array<{
    type: string;
    title: string;
    url: string;
    summary: string;
    category: string;
    tags: string[];
    body: string;
  }> = [];

  for (const a of articles) {
    const slug = a.data.slug || a.id;
    items.push({
      type: '原创文章',
      title: a.data.title,
      url: `/articles/${slug}/`,
      summary: a.data.description,
      category: a.data.category,
      tags: [...a.data.tags, a.data.primaryKeyword, ...a.data.relatedKeywords],
      body: (a.body || '').replace(/[#*`>\-\[\]()]/g, ' ').slice(0, 1200),
    });
  }

  for (const b of brands) {
    items.push({
      type: '品牌档案',
      title: `${b.name} 服务资料与套餐档案`,
      url: `/brands/${b.slug}/`,
      summary: b.summary,
      category: '品牌档案',
      tags: [...b.aliases, b.name, '机场', '套餐', b.protocolsSummary],
      body: `${b.protocolsSummary} ${b.nodesSummary} ${b.routesSummary} ${b.prosSummary}`,
    });
  }

  for (const c of clients) {
    items.push({
      type: '客户端研究',
      title: c.name,
      url: c.articleUrl,
      summary: `${c.type} · 支持系统：${c.os.join('、')}`,
      category: '客户端中心',
      tags: [...c.os, ...c.protocols, c.name],
      body: `${c.permissions} ${c.limitations}`,
    });
  }

  const corePages = [
    { title: '基础百科：科学上网是什么', url: '/wiki/', summary: '科学上网、VPN、代理、机场、节点、协议、订阅与DNS概念解释', category: '核心栏目', tags: ['科学上网', 'VPN', '机场', 'DNS'] },
    { title: '新手入门：八阶段系统学习路线', url: '/beginner/', summary: '从零基础到安全使用的八阶段学习路径与本地进度保存', category: '核心栏目', tags: ['新手入门', '学习路线'] },
    { title: '工具推荐与类型对比', url: '/tools/', summary: 'VPN、代理客户端与订阅服务的机制差异与选择依据', category: '核心栏目', tags: ['工具推荐', 'VPN', '代理客户端'] },
    { title: 'Network Doctor 网络问题诊断工具', url: '/troubleshooting/', summary: '连接失败、速度慢、掉线、订阅更新失败与DNS异常交互诊断', category: '特色工具', tags: ['连接失败', '速度慢', 'DNS', '掉线'] },
    { title: '套餐成本计算器与168条历史记录', url: '/plans/', summary: '月均成本、每GB成本计算器与18家服务商历史套餐记录', category: '特色工具', tags: ['套餐', '价格', '计算器'] },
    { title: '网络原理中心', url: '/network/', summary: 'IP、DNS、TCP、UDP、TLS、路由与直连/中转/专线架构图', category: '核心栏目', tags: ['DNS', 'TCP', 'UDP', 'IEPL', 'IPLC'] },
    { title: '网络代理协议百科', url: '/protocols/', summary: 'SS、VLESS、Trojan与传统VPN协议技术对比', category: '核心栏目', tags: ['SS', 'VLESS', 'Trojan'] },
    { title: '网络安全与隐私保护中心', url: '/security/', summary: '代理加密边界、软件来源校验、订阅凭证保护与购前检查清单', category: '核心栏目', tags: ['安全', '隐私保护'] },
    { title: 'Windows 科学上网指南', url: '/devices/windows/', summary: 'Windows 系统代理与 TUN 模式区别及权限排查', category: '设备指南', tags: ['Windows'] },
    { title: 'macOS 科学上网指南', url: '/devices/macos/', summary: 'macOS 网络扩展授权与 Apple Silicon 兼容检查', category: '设备指南', tags: ['macOS'] },
    { title: 'Android 科学上网指南', url: '/devices/android/', summary: 'Android VPNService、APK 来源校验与后台保活', category: '设备指南', tags: ['Android'] },
    { title: 'iPhone / iOS 科学上网指南', url: '/devices/ios/', summary: 'iOS App Store 分发与 NEPacketTunnelProvider 描述文件', category: '设备指南', tags: ['iPhone', 'iOS'] },
    { title: 'AI 工具网络需求专题（ChatGPT/Claude/Gemini）', url: '/scenarios/ai/', summary: 'AI平台地区政策、出口IP质量与数据隐私边界', category: '应用场景', tags: ['ChatGPT', 'OpenAI', 'Claude', 'Gemini'] },
  ];

  for (const p of corePages) {
    items.push({
      type: '栏目专题',
      title: p.title,
      url: p.url,
      summary: p.summary,
      category: p.category,
      tags: p.tags,
      body: p.summary,
    });
  }

  const activeKeywords = keywordMap.filter((k) => k.yearStatus === '2026正式启用');
  const suggestions = Array.from(new Set(activeKeywords.map((k) => k.keyword))).slice(0, 60);

  return new Response(JSON.stringify({ items, suggestions }), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
