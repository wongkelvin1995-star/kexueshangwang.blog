import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const README_PATH = path.join(ROOT, 'README.md');
const BRANDS = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'brands.json'), 'utf-8'));
const PLANS = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'historical-plans.json'), 'utf-8'));
const ARTICLES_DIR = path.join(ROOT, 'src', 'content', 'articles');
const publishedArticles = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith('.md') || f.endsWith('.mdx'));

function replaceSection(content, startMarker, endMarker, replacement) {
  const startIdx = content.indexOf(startMarker);
  const endIdx = content.indexOf(endMarker);
  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
    throw new Error(`Markers ${startMarker} / ${endMarker} not found in README.md`);
  }
  return (
    content.slice(0, startIdx + startMarker.length) +
    '\n' +
    replacement.trim() +
    '\n' +
    content.slice(endIdx)
  );
}

const statsBlock = [
  '| 项目指标 | 当前真实数量 | 资料说明 |',
  '|---|---:|---|',
  `| 已收录机场品牌 | ${BRANDS.length} 家 | 按委托方指定顺序整理（飞V/FLYV 与浪网在编辑名次中并列第 6） |`,
  `| 历史套餐价格记录 | ${PLANS.length} 条 | 2026-10 至 2026-11 历史公开记录参考，非当前在售承诺 |`,
  '| 每个品牌研究章节 | 36 章 | 覆盖基本资料、历史价目、线路协议、兼容限制、FAQ 与来源 |',
  '| 网络技术研究维度 | 8 维 | Network Standard 8 研究框架（非百分制评分） |',
  `| 已发布原创文章 | ${publishedArticles.length} 篇 | 均具独立规范 URL，另有 64 篇纳入 120 篇长期规划 |`,
  '| 核心研究专题 | 12 个 | 稳定性、测速、节点、专线、协议、客户端、设备、安全与场景 |',
  '| 最近资料核验日期 | 2026-11-28 | 以项目实际数据与仓库提交时间为准 |',
].join('\n');

const tableRows = BRANDS.map((b) => {
  const rank = b.displayOrder;
  const brandTitle = b.name === '飞V' ? '飞V（FLYV）' : b.name;
  const eng = b.englishName ? ` / ${b.englishName}` : '';
  const price = b.repPlan ? `${b.repPlan.priceRaw}（${b.repPlan.historicalDate}）` : '详见档案';
  const quota = b.repPlan ? b.repPlan.trafficQuota : '详见档案';
  const period = b.repPlan ? b.repPlan.billingPeriod : '详见档案';
  const feature = (b.prosSummary || b.cardIntro).replace(/\|/g, '｜').slice(0, 52);
  const regLink = `[立即注册](${b.affiliateUrl})`;
  const archiveLink = `[查看档案](https://kexueshangwang.blog/brands/${b.slug}/)`;
  return `| ${rank} | **${brandTitle}**${eng} | ${price} | ${quota} | ${period} | ${feature} | ${regLink} | ${archiveLink} |`;
});

const tableBlock = [
  '| 排名 | 机场品牌 | 最低参考价格 | 流量额度 | 付款周期 | 核心特点 | 注册入口 | 品牌档案 |',
  '|---:|---|---:|---|---|---|---|---|',
  ...tableRows,
].join('\n');

if (!fs.existsSync(README_PATH)) {
  console.log('README.md not created yet; skipping marker injection.');
  process.exit(0);
}

let readme = fs.readFileSync(README_PATH, 'utf-8');
readme = replaceSection(readme, '<!-- BRAND_STATS_START -->', '<!-- BRAND_STATS_END -->', statsBlock);
readme = replaceSection(readme, '<!-- BRAND_TABLE_START -->', '<!-- BRAND_TABLE_END -->', tableBlock);
fs.writeFileSync(README_PATH, readme, 'utf-8');

console.log(`Synced README.md with ${BRANDS.length} brands, ${PLANS.length} plans, and ${publishedArticles.length} articles.`);
