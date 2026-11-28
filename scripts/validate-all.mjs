import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, 'src', 'data');
const DIST_DIR = path.join(ROOT, 'dist');

const EXPECTED_AFF = new Map([
  ['lingdongyun', 'https://varnexa.lingdongaff.com/#/?code=swsxdrXV'],
  ['twilight', 'https://varnexa.twilightaff.com/#/?code=62PzHE1r'],
  ['breezenet', 'https://downloadshare.breezenetttt.sbs/#/?code=TlhWRpUV'],
  ['flycat', 'https://flycat1.flycatvipaff.cc/#/?code=4M2I8RJC'],
  ['dalaoyun', 'https://a01vipaff.dalaoyunaff.com/#/?code=UD09F9NG'],
  ['flyv', 'https://varnexa.flyvaff.com/#/?code=mG5sqyBX'],
  ['wavenet', 'https://varnexa.wavenetaff.com/#/?code=5SK2ecJg'],
  ['invisible', 'https://varnexa.invisibleaff.com/#/?code=O8PoN6KV'],
  ['laddercloud', 'https://varnexa.ladderaff.com/#/?code=NSTRhs22'],
  ['worryfree', 'https://wep01.worryfreeaff.com/#/?code=yMLO62em'],
  ['firefly', 'https://fly.fireflyxx.cfd/#/?code=xj1q58e6'],
  ['globalcloud', 'https://n3oplhjnm.quanqiugttt1.club/#/?code=1HDFZHEY'],
  ['civet', 'https://vip02.civetaff.com/#/?code=T8ZAmQSc'],
  ['flashleap', 'https://vip02.flashleapaff.com/#/?code=Mn2H0udG'],
  ['kuajie', 'https://vip02.kuajieaff.com/#/?code=7qwKLTS6'],
  ['sogo', 'https://jbvfh.sogotztz2.sbs/#/?code=P18TIVWI'],
  ['u1s1', 'https://pkdj7.vipaff.cc/#/?code=rfLISg4u'],
  ['v2yun', 'https://fast.v2yunvipaff.com/#/?code=JnUG93Xv'],
]);

let errors = 0;
function assert(cond, msg) {
  if (!cond) {
    console.error(`FAIL: ${msg}`);
    errors++;
  }
}

// 1. Validate brands & affiliate links & 168 plans
const brands = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'brands.json'), 'utf-8'));
const plans = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'historical-plans.json'), 'utf-8'));
const keywords = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'keyword-map.json'), 'utf-8'));

assert(brands.length === 18, `Expected 18 brands, got ${brands.length}`);
assert(plans.length === 168, `Expected 168 historical plans, got ${plans.length}`);
assert(keywords.length === 180, `Expected 180 SEO keywords, got ${keywords.length}`);

const flyv = brands.find((b) => b.slug === 'flyv');
const wavenet = brands.find((b) => b.slug === 'wavenet');
assert(flyv?.editorialRank === 6 && wavenet?.editorialRank === 6, '飞V与浪网 must tie at editorialRank 6');

for (const b of brands) {
  const expectedUrl = EXPECTED_AFF.get(b.slug);
  assert(b.affiliateUrl === expectedUrl, `Affiliate URL mismatch for ${b.slug}: ${b.affiliateUrl} !== ${expectedUrl}`);
}

// 2. Validate keyword uniqueness & 2027 reserve count
const kwIds = new Set(keywords.map((k) => k.id));
assert(kwIds.size === 180, `Duplicate keyword IDs found`);
const reserve2027 = keywords.filter((k) => k.yearStatus === '2027年度储备');
assert(reserve2027.length === 4, `Expected 4 reserve 2027 keywords, got ${reserve2027.length}`);

// 3. Validate built dist/ output if present
if (fs.existsSync(DIST_DIR)) {
  const walk = (dir) => {
    const res = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) res.push(...walk(full));
      else if (entry.name.endsWith('.html')) res.push(full);
    }
    return res;
  };

  const htmlFiles = walk(DIST_DIR);
  assert(htmlFiles.length > 60, `Expected >60 built HTML pages, got ${htmlFiles.length}`);

  // Check brand pages contain exact locked affiliate URL & rel="sponsored nofollow"
  for (const b of brands) {
    const brandHtmlPath = path.join(DIST_DIR, 'brands', b.slug, 'index.html');
    assert(fs.existsSync(brandHtmlPath), `Missing built brand page: ${brandHtmlPath}`);
    if (fs.existsSync(brandHtmlPath)) {
      const html = fs.readFileSync(brandHtmlPath, 'utf-8');
      const expectedUrl = EXPECTED_AFF.get(b.slug);
      assert(html.includes(`href="${expectedUrl}"`), `Built brand page ${b.slug} missing exact aff URL ${expectedUrl}`);
      assert(html.includes('sponsored nofollow'), `Built brand page ${b.slug} missing sponsored nofollow`);
    }
  }

  // Check no href="#" placeholders in dist HTML
  for (const f of htmlFiles) {
    const html = fs.readFileSync(f, 'utf-8');
    assert(!html.includes('href="#"'), `Found placeholder href="#" in ${path.relative(DIST_DIR, f)}`);
    assert(html.includes('<html lang="zh-CN"'), `Missing lang="zh-CN" in ${path.relative(DIST_DIR, f)}`);
  }

  // Check sitemap.xml and robots.txt
  assert(fs.existsSync(path.join(DIST_DIR, 'sitemap.xml')), 'Missing dist/sitemap.xml');
  assert(fs.existsSync(path.join(DIST_DIR, 'robots.txt')), 'Missing dist/robots.txt');
  assert(fs.existsSync(path.join(DIST_DIR, 'search-index.json')), 'Missing dist/search-index.json');
  assert(fs.existsSync(path.join(DIST_DIR, '404.html')), 'Missing dist/404.html');

  // Verify homepage H1 is 科学上网 and doesn't leak 2027 into Title/H1
  const homeHtml = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf-8');
  assert(homeHtml.includes('<h1') && homeHtml.includes('科学上网</h1>'), 'Homepage H1 must be 科学上网');
  assert(!homeHtml.includes('<title>2027'), 'Homepage Title must not use 2027');
}

if (errors > 0) {
  console.error(`Validation failed with ${errors} error(s).`);
  process.exit(1);
} else {
  console.log(`ALL VALIDATIONS PASSED: 18 brands, 168 plans, 180 keywords, 18 locked aff links, and built HTML checks.`);
}
