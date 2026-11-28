import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SOURCE_DIR = path.join(ROOT, 'content-source', 'airport-brand-md');
const DATA_DIR = path.join(ROOT, 'src', 'data');

fs.mkdirSync(DATA_DIR, { recursive: true });

const BRAND_META = [
  { displayOrder: 1, editorialRank: 1, name: '灵动云', slug: 'lingdongyun', aliases: ['Lingdong Cloud', '灵动云机场'], expectedPlans: 9, aff: 'https://varnexa.lingdongaff.com/#/?code=swsxdrXV' },
  { displayOrder: 2, editorialRank: 2, name: '暮光加速', slug: 'twilight', aliases: ['Twilight', '暮光加速机场'], expectedPlans: 9, aff: 'https://varnexa.twilightaff.com/#/?code=62PzHE1r' },
  { displayOrder: 3, editorialRank: 3, name: '微风网络', slug: 'breezenet', aliases: ['BreezeNet', '微风网络机场'], expectedPlans: 6, aff: 'https://downloadshare.breezenetttt.sbs/#/?code=TlhWRpUV' },
  { displayOrder: 4, editorialRank: 4, name: '飞猫云', slug: 'flycat', aliases: ['FlyCat', '飞猫云机场'], expectedPlans: 7, aff: 'https://flycat1.flycatvipaff.cc/#/?code=4M2I8RJC' },
  { displayOrder: 5, editorialRank: 5, name: '大佬云', slug: 'dalaoyun', aliases: ['Dalaoyun', '大佬云机场'], expectedPlans: 7, aff: 'https://a01vipaff.dalaoyunaff.com/#/?code=UD09F9NG' },
  { displayOrder: 6, editorialRank: 6, name: '飞V', slug: 'flyv', aliases: ['FlyV', '飞V机场'], expectedPlans: 9, aff: 'https://varnexa.flyvaff.com/#/?code=mG5sqyBX' },
  { displayOrder: 7, editorialRank: 6, name: '浪网', slug: 'wavenet', aliases: ['WaveNet', '浪网机场'], expectedPlans: 9, aff: 'https://varnexa.wavenetaff.com/#/?code=5SK2ecJg' },
  { displayOrder: 8, editorialRank: 7, name: '隐形人', slug: 'invisible', aliases: ['Invisible', '隐形人机场'], expectedPlans: 9, aff: 'https://varnexa.invisibleaff.com/#/?code=O8PoN6KV' },
  { displayOrder: 9, editorialRank: 8, name: '梯子云', slug: 'laddercloud', aliases: ['LadderCloud', '梯子云机场'], expectedPlans: 9, aff: 'https://varnexa.ladderaff.com/#/?code=NSTRhs22' },
  { displayOrder: 10, editorialRank: 9, name: '无忧连接', slug: 'worryfree', aliases: ['WorryFree', '无忧连接机场'], expectedPlans: 8, aff: 'https://wep01.worryfreeaff.com/#/?code=yMLO62em' },
  { displayOrder: 11, editorialRank: 10, name: 'Firefly', slug: 'firefly', aliases: ['萤火虫', 'Firefly机场'], expectedPlans: 6, aff: 'https://fly.fireflyxx.cfd/#/?code=xj1q58e6' },
  { displayOrder: 12, editorialRank: 11, name: '全球云', slug: 'globalcloud', aliases: ['GlobalCloud', '全球云机场'], expectedPlans: 9, aff: 'https://n3oplhjnm.quanqiugttt1.club/#/?code=1HDFZHEY' },
  { displayOrder: 13, editorialRank: 12, name: '灵猫网络', slug: 'civet', aliases: ['Civet', '灵猫机场'], expectedPlans: 8, aff: 'https://vip02.civetaff.com/#/?code=T8ZAmQSc' },
  { displayOrder: 14, editorialRank: 13, name: '闪跃 FlashLeap', slug: 'flashleap', aliases: ['FlashLeap', '闪跃'], expectedPlans: 16, aff: 'https://vip02.flashleapaff.com/#/?code=Mn2H0udG' },
  { displayOrder: 15, editorialRank: 14, name: '跨界云', slug: 'kuajie', aliases: ['Kuajie', '跨界云机场'], expectedPlans: 11, aff: 'https://vip02.kuajieaff.com/#/?code=7qwKLTS6' },
  { displayOrder: 16, editorialRank: 15, name: 'Sogo云', slug: 'sogo', aliases: ['Sogo', 'Sogo云机场'], expectedPlans: 14, aff: 'https://jbvfh.sogotztz2.sbs/#/?code=P18TIVWI' },
  { displayOrder: 17, editorialRank: 16, name: 'U1S1（有一说一）', slug: 'u1s1', aliases: ['U1S1', '有一说一'], expectedPlans: 7, aff: 'https://pkdj7.vipaff.cc/#/?code=rfLISg4u' },
  { displayOrder: 18, editorialRank: 17, name: '唯兔云（V2云）', slug: 'v2yun', aliases: ['V2云', '唯兔云', 'V2Yun'], expectedPlans: 15, aff: 'https://fast.v2yunvipaff.com/#/?code=JnUG93Xv' },
];

const files = fs.readdirSync(SOURCE_DIR).filter((f) => f.endsWith('.md') && !f.startsWith('00_'));

function parseChapters(mdContent) {
  const lines = mdContent.split(/\r?\n/);
  const chapters = [];
  let current = null;
  for (const line of lines) {
    const match = line.match(/^##\s+(\d{2})\.\s+(.+)$/);
    if (match) {
      if (current) {
        current.content = current.lines.join('\n').trim();
        delete current.lines;
        chapters.push(current);
      }
      current = {
        number: match[1],
        title: match[2].trim(),
        lines: [],
      };
    } else if (current) {
      current.lines.push(line);
    }
  }
  if (current) {
    current.content = current.lines.join('\n').trim();
    delete current.lines;
    chapters.push(current);
  }
  return chapters;
}

function parsePlanTable(chapter07Content, brandSlug, brandName) {
  const lines = chapter07Content.split(/\r?\n/);
  const plans = [];
  let inTable = false;
  for (const line of lines) {
    if (line.startsWith('|套餐|')) {
      inTable = true;
      continue;
    }
    if (inTable && line.startsWith('|---')) {
      continue;
    }
    if (inTable && line.startsWith('|')) {
      const cells = line.split('|').slice(1, -1).map((c) => c.trim());
      if (cells.length >= 6) {
        const [planName, priceRaw, billingPeriod, trafficQuota, monthlyEquivalentRaw, costPerGBRaw] = cells;
        const priceNum = parseFloat(priceRaw.replace(/[^\d.]/g, '')) || 0;
        let trafficType = '未知';
        if (/周期月|每月|\/月/.test(trafficQuota) || billingPeriod === '月付') {
          if (!/不限时|一次性|总量|冲突/.test(trafficQuota)) {
            trafficType = '每月重置';
          }
        }
        if (/一次性|总量/.test(trafficQuota) || billingPeriod === '一次性') {
          trafficType = '一次性';
        }
        if (/冲突|不明/.test(trafficQuota)) {
          trafficType = '口径冲突/未知';
        }
        plans.push({
          id: `${brandSlug}-${plans.length + 1}`,
          brandId: brandSlug,
          brandName,
          planName,
          priceRaw,
          price: priceNum,
          currency: 'CNY',
          billingPeriod,
          trafficQuota,
          trafficType,
          validity: billingPeriod,
          resetRule: trafficType === '每月重置' ? '按周期月重置（历史记录）' : trafficType === '一次性' ? '一次性总量（不重置）' : '口径待核实',
          multiplier: '未在全节点表逐一核实',
          historicalDate: '2026-10 至 2026-11',
          source: '品牌全维度资料档案 第07章',
          verificationStatus: /冲突|不明/.test(trafficQuota) ? '来源存在冲突' : '历史公开记录',
          conflictGroup: /冲突/.test(trafficQuota) ? '存在历史口径冲突' : '无',
          monthlyEquivalent: monthlyEquivalentRaw,
          costPerGB: costPerGBRaw,
        });
      }
    } else if (inTable && !line.startsWith('|')) {
      inTable = false;
    }
  }
  return plans;
}

function parseFaqs(chapter33Content) {
  const lines = chapter33Content.split(/\r?\n/);
  const faqs = [];
  let current = null;
  for (const line of lines) {
    const match = line.match(/^###\s+\d+\.\s+(.+)$/);
    if (match) {
      if (current) {
        current.answer = current.lines.join('\n').trim();
        delete current.lines;
        faqs.push(current);
      }
      current = { question: match[1].trim(), lines: [] };
    } else if (current) {
      current.lines.push(line);
    }
  }
  if (current) {
    current.answer = current.lines.join('\n').trim();
    delete current.lines;
    faqs.push(current);
  }
  return faqs;
}

function extractAffLink(chapter06Content) {
  const match = chapter06Content.match(/https?:\/\/[^\s`)]+/);
  return match ? match[0] : '';
}

const brands = [];
const allPlans = [];
const affiliateLinks = [];
const editorialOrder = [];
const evidenceIndex = [];

for (const meta of BRAND_META) {
  const prefix = String(meta.displayOrder).padStart(2, '0') + '_';
  const file = files.find((f) => f.startsWith(prefix));
  if (!file) {
    throw new Error(`Missing brand MD file for ${meta.name} (${prefix})`);
  }
  const raw = fs.readFileSync(path.join(SOURCE_DIR, file), 'utf-8');
  const chapters = parseChapters(raw);
  if (chapters.length !== 36) {
    console.warn(`Warning: ${meta.name} has ${chapters.length} chapters (expected 36)`);
  }

  const chMap = Object.fromEntries(chapters.map((c) => [c.number, c]));
  const parsedAff = extractAffLink(chMap['06']?.content || '');
  if (parsedAff !== meta.aff) {
    throw new Error(`Affiliate link mismatch for ${meta.name}: parsed "${parsedAff}" vs expected "${meta.aff}"`);
  }

  const plans = parsePlanTable(chMap['07']?.content || '', meta.slug, meta.name);
  if (plans.length !== meta.expectedPlans) {
    console.warn(`Warning: ${meta.name} parsed ${plans.length} plans (expected ${meta.expectedPlans})`);
  }

  const faqs = parseFaqs(chMap['33']?.content || '');

  allPlans.push(...plans);
  affiliateLinks.push({
    displayOrder: meta.displayOrder,
    editorialRank: meta.editorialRank,
    brandId: meta.slug,
    brandName: meta.name,
    url: parsedAff,
    rel: 'sponsored nofollow noopener',
    sourceFile: file,
    verified: true,
  });

  editorialOrder.push({
    displayOrder: meta.displayOrder,
    editorialRank: meta.editorialRank,
    brandId: meta.slug,
    brandName: meta.name,
    note: meta.editorialRank === 6 ? '与浪网/飞V并列第六（委托方指定展示顺序）' : '委托方指定展示顺序（非实测性能榜）',
  });

  const summary = (chMap['02']?.content || '').split('\n')[0] || '';
  const positioning = (chMap['03']?.content || '').split('\n')[0] || '';
  const ch01 = chMap['01']?.content || '';
  const engMatch = ch01.match(/英文\/别名[：:]\s*([^。；;\n]+)/);
  const englishName = engMatch ? engMatch[1].trim() : meta.aliases[0];

  const protocolsSummary = (chMap['13']?.content || '').split('\n')[0] || '';
  const routesSummary = (chMap['12']?.content || '').split('\n')[0] || '';
  const nodesSummary = (chMap['11']?.content || '').split('\n')[0] || '';
  const entrySummary = (chMap['05']?.content || '').split('\n')[0] || '';
  const clientsContent = chMap['19']?.content || '';
  const devicesContent = chMap['22']?.content || '';
  const discountContent = chMap['24']?.content || '';
  const prosSummary = (chMap['25']?.content || '').split('\n')[0] || '';
  const consSummary = (chMap['26']?.content || '').split('\n')[0] || '';
  const suitableFor = (chMap['27']?.content || '').split('\n')[0] || '';

  // Representative historical plan (prefer lowest monthly plan; otherwise lowest priced plan)
  const monthlyPlans = plans.filter((p) => p.billingPeriod === '月付' && p.price > 0).sort((a, b) => a.price - b.price);
  const anyPricedPlans = plans.filter((p) => p.price > 0).sort((a, b) => a.price - b.price);
  const repPlan = monthlyPlans[0] || anyPricedPlans[0] || plans[0];

  // Clean 80-150 char factual card intro
  const rawIntro = `${summary} ${positioning}`.replace(/\s+/g, ' ').trim();
  const cardIntro = rawIntro.length > 142 ? rawIntro.slice(0, 140) + '…' : rawIntro;

  // Discount factual label
  const codeMatch = discountContent.match(/`([^`]+)`/);
  const discountLabel = codeMatch
    ? `历史活动标识：${codeMatch[1]}（未结算验证）`
    : '暂无已核实当期优惠';

  // Route & client factual short labels
  const hasIEPL = /IEPL/i.test(routesSummary + protocolsSummary);
  const hasIPLC = /IPLC/i.test(routesSummary + protocolsSummary);
  const routeLabel = hasIEPL && hasIPLC ? 'IEPL / IPLC（外部资料记录）' : hasIEPL ? 'IEPL 线路（外部资料记录）' : hasIPLC ? 'IPLC 线路（外部资料记录）' : '中转/直连（详见档案第12章）';
  const hasOfficialClient = /专用客户端|官方客户端/.test(routesSummary + protocolsSummary + (chMap['20']?.content || ''));
  const hasClashMention = /Clash/i.test(clientsContent) && !/不将行业常见客户端写成品牌已经支持/.test(clientsContent) ? true : /Clash/.test(routesSummary + protocolsSummary);
  const clientLabel = hasOfficialClient && hasClashMention
    ? '含专用客户端与Clash资料'
    : hasOfficialClient
      ? '资料提及专用客户端'
      : '兼容通用订阅需核对内核';

  // Evidence-based feature tags (3-5 per brand)
  const featureTags = [];
  const filterKeys = new Set();

  if (plans.some((p) => p.billingPeriod === '月付')) {
    featureTags.push({ label: '月付套餐', href: '/plans/', key: 'monthly' });
    filterKeys.add('monthly');
  }
  if (plans.some((p) => p.billingPeriod === '年付')) {
    featureTags.push({ label: '年付套餐', href: '/plans/', key: 'annual' });
    filterKeys.add('annual');
  }
  if (plans.some((p) => p.billingPeriod === '一次性')) {
    featureTags.push({ label: '一次性流量', href: '/plans/', key: 'onetime' });
    filterKeys.add('onetime');
  }
  if (plans.some((p) => { const m = p.trafficQuota.match(/(\d+)/); return m && parseInt(m[1], 10) >= 500; })) {
    featureTags.push({ label: '大流量套餐', href: '/plans/', key: 'high-traffic' });
    filterKeys.add('high-traffic');
  }
  if (plans.some((p) => p.billingPeriod === '月付' && p.price > 0 && p.price <= 20)) {
    featureTags.push({ label: '低预算选择', href: '/plans/', key: 'budget' });
    filterKeys.add('budget');
  }
  if (plans.some((p) => { const c = parseFloat(p.costPerGB.replace(/[^\d.]/g, '')); return c > 0 && c <= 0.2; })) {
    featureTags.push({ label: '高性价比', href: '/plans/', key: 'value' });
    filterKeys.add('value');
  }
  if (hasIEPL) {
    featureTags.push({ label: 'IEPL专线', href: '/articles/iepl/', key: 'dedicated' });
    filterKeys.add('dedicated');
  } else if (hasIPLC) {
    featureTags.push({ label: 'IPLC专线', href: '/articles/iplc/', key: 'dedicated' });
    filterKeys.add('dedicated');
  }
  if (hasOfficialClient) {
    featureTags.push({ label: '官方客户端', href: '/clients/', key: 'official-client' });
  }
  if (/不限设备|台设备|多设备/.test(devicesContent)) {
    featureTags.push({ label: '多设备支持', href: '/devices/', key: 'multi-device' });
    filterKeys.add('multi-device');
  }
  if (/ChatGPT|OpenAI|AI/.test(chMap['17']?.content || '') && !/没有本轮直接验证/.test(chMap['17']?.content || '')) {
    featureTags.push({ label: 'AI工具', href: '/scenarios/ai/', key: 'ai' });
    filterKeys.add('ai');
  }
  if (/Netflix|YouTube|流媒体/.test(chMap['16']?.content || '') && !/未进行.*实际登录/.test(chMap['16']?.content || '')) {
    featureTags.push({ label: '流媒体', href: '/scenarios/streaming/', key: 'streaming' });
    filterKeys.add('streaming');
  }
  if (/试用|入门|新手|轻量/.test(suitableFor)) {
    featureTags.push({ label: '新手友好', href: '/beginner/', key: 'beginner' });
  }

  evidenceIndex.push({
    brandId: meta.slug,
    brandName: meta.name,
    sourceFile: file,
    retrievalDate: '2026-11-27',
    evidenceStatus: '历史公开记录',
    hasConflicts: plans.some((p) => p.verificationStatus === '来源存在冲突'),
    notes: '含推广链接；未登录商家后台，未开展独立测速，历史价格不代表当前结算价。',
  });

  brands.push({
    id: meta.slug,
    slug: meta.slug,
    displayOrder: meta.displayOrder,
    editorialRank: meta.editorialRank,
    name: meta.name,
    aliases: meta.aliases,
    sourceFile: file,
    retrievalDate: '2026-11-27',
    affiliateUrl: parsedAff,
    planCount: plans.length,
    summary,
    entrySummary,
    nodesSummary,
    routesSummary,
    protocolsSummary,
    discountSummary: discountContent.split('\n')[0] || '',
    discountLabel,
    englishName,
    cardIntro,
    repPlan: repPlan ? {
      planName: repPlan.planName,
      priceRaw: repPlan.priceRaw,
      trafficQuota: repPlan.trafficQuota,
      billingPeriod: repPlan.billingPeriod,
      monthlyEquivalent: repPlan.monthlyEquivalent,
      historicalDate: repPlan.historicalDate,
    } : null,
    routeLabel,
    clientLabel,
    suitableFor: suitableFor.length > 72 ? suitableFor.slice(0, 70) + '…' : suitableFor,
    featureTags: featureTags.slice(0, 5),
    filterKeys: Array.from(filterKeys),
    prosSummary: prosSummary.length > 72 ? prosSummary.slice(0, 70) + '…' : prosSummary,
    consSummary,
    faqs,
    chapters: chapters.filter((c) => c.number !== '34' && c.number !== '35'),
    seoKeywordsCount: 50,
    seoTopicsCount: 20,
  });
}

fs.writeFileSync(path.join(DATA_DIR, 'brands.json'), JSON.stringify(brands, null, 2), 'utf-8');
fs.writeFileSync(path.join(DATA_DIR, 'historical-plans.json'), JSON.stringify(allPlans, null, 2), 'utf-8');
fs.writeFileSync(path.join(DATA_DIR, 'affiliate-links.json'), JSON.stringify(affiliateLinks, null, 2), 'utf-8');
fs.writeFileSync(path.join(DATA_DIR, 'editorial-order.json'), JSON.stringify(editorialOrder, null, 2), 'utf-8');
fs.writeFileSync(path.join(DATA_DIR, 'evidence-index.json'), JSON.stringify(evidenceIndex, null, 2), 'utf-8');

console.log(`Imported ${brands.length} brands, ${allPlans.length} historical plans, ${affiliateLinks.length} locked affiliate links.`);
