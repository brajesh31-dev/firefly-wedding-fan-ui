'use strict';
// Independent archive consumer gate. It never publishes, copies source runtime
// files into the consumer, fetches artwork, or modifies the original tests.
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const http = require('node:http');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');

const BASELINE = '657d1655eafe7e80aedec672a7c7ffe64b8056a8';
const TESTS_SHA256 = 'ee128c9202ef5584c4a8aad08b007e75c3e3081eea7c393fb2c07217960b0f49';
const SCOPE = 'brajesh31-dev';
const REPO = 'brajesh31-dev/firefly-wedding-fan-ui';
const HELD = ["guest-rsvp", "letter-replies", "venue-seating"];
const STATIC_ONLY = process.argv.length === 3 && process.argv[2] === '--static';
assert.ok(process.argv.length === 2 || STATIC_ONLY, 'Only --static is supported');
const root = STATIC_ONLY && process.env.FIREFLY_WEDDING_SOURCE
  ? path.resolve(process.env.FIREFLY_WEDDING_SOURCE)
  : path.resolve(__dirname, '..');
const auditPath = STATIC_ONLY && process.env.FIREFLY_WEDDING_AUDIT
  ? path.resolve(process.env.FIREFLY_WEDDING_AUDIT)
  : path.join(root, 'tools/source-audit.json');
const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const readJSON = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const sorted = values => [...values].sort();
const safeSlug = value => typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
const safeId = value => typeof value === 'string' && /^[A-Za-z][A-Za-z0-9_-]*$/.test(value);

function regularFile(file) {
  const st = fs.lstatSync(file);
  assert.ok(st.isFile() && !st.isSymbolicLink(), 'Not a regular file: ' + file);
  return fs.readFileSync(file);
}
function walk(dir, prefix = '') {
  const result = [];
  for (const name of fs.readdirSync(dir).sort()) {
    const p = path.join(dir, name);
    const st = fs.lstatSync(p);
    assert.ok(!st.isSymbolicLink(), 'Installed symlink: ' + p);
    const key = prefix + name;
    if (st.isDirectory()) result.push(...walk(p, key + '/'));
    else { assert.ok(st.isFile(), 'Installed nonregular path: ' + p); result.push(key); }
  }
  return result;
}

function extractTests(catalog) {
  const file = path.join(root, 'tools/test-components.cjs');
  const bytes = regularFile(file);
  assert.equal(sha256(bytes), TESTS_SHA256, 'Original component test source changed; review static snapshot and hash before proceeding');
  const source = bytes.toString('utf8');
  const startMarker = 'const tests=[\n';
  const endMarker = '\n];\n(async()=>{';
  const start = source.indexOf(startMarker), end = source.indexOf(endMarker, start);
  assert.ok(start >= 0 && end > start, 'Cannot find exact reviewed test array bounds');
  assert.equal(source.lastIndexOf(startMarker), start);
  assert.equal(source.lastIndexOf(endMarker), end);
  const array = source.slice(start + 'const tests='.length, end + 2);
  assert.ok(array.startsWith('[\n') && array.endsWith('\n]'));
  assert.equal(sha256(Buffer.from(array)), '697a9512e1b5789e082846ff107c5c2946c3651b4eb107c3952b966c6dfa4b68');
  // Static reviewed copy of only the 22 eligible original actions.
  // The source runner footer and held test bodies are never executed.
  const tests = [
{name:"letter-composer",run:async(page,downloadFile)=>{await page.locator('#body').fill('A quiet garden');assert.equal(await page.locator('#count').textContent(),'3 words · 14 characters · 1 line');await page.locator('#tone').selectOption('#f1d9dc');assert.match(await downloadFile('Download letter','garden-letter.txt'),/A quiet garden/);}},
{name:"correspondence-tray",run:async(page,downloadFile)=>{await page.locator('#folder').selectOption('Filed');await page.locator('#file').click();assert.match(await page.locator('#trays .card').nth(2).textContent(),/Garden note/);await page.locator('#undo').click();assert.match(await page.locator('#trays .card').first().textContent(),/Garden note/);}},
{name:"envelope-fit",run:async(page,downloadFile)=>{assert.equal(await page.locator('#fit').textContent(),'Fits');await page.locator('#rotate').uncheck();assert.equal(await page.locator('#fit').textContent(),'Does not fit');await page.locator('#eh').fill('150');assert.equal(await page.locator('#fit').textContent(),'Fits');}},
{name:"paper-seal",run:async(page,downloadFile)=>{await page.locator('#name').fill('SG');await page.locator('#shape').selectOption('Diamond');assert.equal(await page.locator('#motif path').count(),1);assert.match(await downloadFile('Export seal','paper-seal.svg'),/>SG</);}},
{name:"thread-spools",run:async(page,downloadFile)=>{await page.locator('#use').click();assert.match(await page.locator('#spools h3').first().textContent(),/9 left/);await page.locator('#length').fill('8');await page.locator('#use').click();await page.locator('#use').click();assert.match(await page.locator('#status').textContent(),/remaining/);await page.locator('#undo').click();assert.match(await page.locator('#spools h3').first().textContent(),/9 left/);}},
{name:"folded-fan",run:async(page,downloadFile)=>{await page.locator('#angle').fill('140');await page.locator('#ribs-count').fill('10');assert.equal(await page.locator('#ribs line').count(),10);assert.match(await downloadFile('Export fan','folded-fan.svg'),/A142 142/);}},
{name:"lantern-motif",run:async(page,downloadFile)=>{await page.locator('#n').fill('7');await page.locator('#shape').selectOption('Circle');assert.equal(await page.locator('#motifs circle').count(),7);await page.locator('#shade-color').selectOption('#dfa8af');assert.match(await downloadFile('Export lantern art','lantern-art.svg'),/#dfa8af/);}},
{name:"ribbon-palette",run:async(page,downloadFile)=>{assert.match(await page.locator('#values').textContent(),/340° \/ 160°/);await page.locator('#swap').click();assert.match(await page.locator('#values').textContent(),/160° \/ 340°/);assert.equal(JSON.parse(await downloadFile('Export palette','ribbon-palette.json')).complement,340);}},
{name:"invitation-layout",run:async(page,downloadFile)=>{await page.locator('#heading').fill('Garden tea');await page.locator('#align').selectOption('right');assert.equal(await page.locator('#card').evaluate(e=>e.style.textAlign),'right');await page.locator('#orientation').selectOption('Landscape');await page.locator('#size').fill('34');assert.equal(await page.locator('#card').getAttribute('data-orientation'),'Landscape');assert.equal(await page.locator('#title').evaluate(e=>getComputedStyle(e).fontSize),'34px');const d=JSON.parse(await downloadFile('Export invitation','invitation-layout.json'));assert.equal(d.title,'Garden tea');assert.equal(d.orientation,'Landscape');assert.equal(d.size,34);}},
{name:"festival-clock",run:async(page,downloadFile)=>{assert.equal(await page.locator('#readout').textContent(),'00:15 · next day');await page.locator('#time').fill('00:30');await page.locator('#offset').fill('-60');assert.equal(await page.locator('#readout').textContent(),'23:30 · previous day');}},
{name:"garden-lantern-grid",run:async(page,downloadFile)=>{for(let i=1;i<=4;i++)await page.getByRole('button',{name:'Plot '+i+' empty'}).click();await page.getByRole('button',{name:'Plot 5 empty'}).click();assert.match(await page.locator('#status').textContent(),/supply limit/);await page.locator('#undo').click();assert.match(await page.locator('#stock').textContent(),/1 gold/);}},
{name:"firefly-pattern",run:async(page,downloadFile)=>{await page.locator('#count').fill('18');assert.equal(await page.locator('#dots circle').count(),18);await page.locator('#pause').click();assert.equal(await page.locator('#field').getAttribute('data-paused'),'true');await page.locator('#color').selectOption('#df9bb4');assert.equal(await page.locator('#dots circle').first().getAttribute('fill'),'#df9bb4');}},
{name:"pressed-flower",run:async(page,downloadFile)=>{await page.locator('#count').fill('9');await page.locator('#angle').fill('25');assert.equal(await page.locator('#petals ellipse').count(),9);assert.match(await page.locator('#petals ellipse').first().getAttribute('transform'),/rotate\(25/);assert.match(await downloadFile('Export flower','pressed-flower.svg'),/ellipse/);}},
{name:"moon-reflection",run:async(page,downloadFile)=>{assert.equal(await page.locator('#coords').textContent(),'Moon (180, 65) · reflected (180, 175)');await page.locator('#y').fill('75');assert.equal(await page.locator('#reflection').getAttribute('cy'),'195');await page.locator('#x').fill('120');assert.equal(await page.locator('#moon').getAttribute('cx'),'120');}},
{name:"venue-estimate",run:async(page,downloadFile)=>{assert.equal(await page.locator('#total').textContent(),'28 model points');await page.locator('#hours').fill('4');await page.locator('#lantern').uncheck();assert.equal(JSON.parse(await downloadFile('Export estimate','venue-estimate.json')).total,30);}},
{name:"event-timeline",run:async(page,downloadFile)=>{await page.locator('#add').click();assert.match(await page.locator('#conflicts').textContent(),/Lantern viewing \/ Paper exhibition/);await page.locator('#undo').click();assert.equal(await page.locator('#conflicts').textContent(),'No conflicts');}},
{name:"table-fabric-contrast",run:async(page,downloadFile)=>{await page.locator('#bw').click();assert.equal(await page.locator('#ratio').textContent(),'21.00:1');await page.locator('#swap').click();assert.equal(await page.locator('#ratio').textContent(),'21.00:1');await page.locator('#ink').fill('#000000');assert.equal(await page.locator('#ratio').textContent(),'1.00:1');}},
{name:"paper-logic-grid",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Fan Pond unknown'}).click();await page.getByRole('button',{name:'Fan Pond excluded'}).click();assert.equal(await page.locator('[data-state="2"]').count(),1);assert.equal(await page.locator('[data-state="1"]').count(),4);await page.locator('#undo').click();assert.equal(await page.locator('[data-state="1"]').count(),1);}},
{name:"garden-memory",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Card 1',exact:true}).click();await page.getByRole('button',{name:'Card 4',exact:true}).click();assert.match(await page.locator('#result').textContent(),/1\/4 pairs/);await page.getByRole('button',{name:'Card 2',exact:true}).click();await page.getByRole('button',{name:'Card 3',exact:true}).click();await page.locator('#hide').click();assert.equal(await page.getByRole('button',{name:'Card 2',exact:true}).count(),1);}},
{name:"path-tile-reflection",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Tile 1 cream'}).click();assert.equal(await page.getByRole('button',{name:'Tile 4 rose'}).count(),1);await page.locator('#mirror').selectOption('Vertical');await page.getByRole('button',{name:'Tile 2 cream'}).click();assert.equal(await page.getByRole('button',{name:'Tile 14 rose'}).count(),1);await page.locator('#undo').click();assert.equal(await page.getByRole('button',{name:'Tile 14 cream'}).count(),1);}},
{name:"garden-path-map",run:async(page,downloadFile)=>{assert.match(await page.locator('#route').textContent(),/5 units/);await page.locator('#closed').check();assert.match(await page.locator('#route').textContent(),/8 units/);await page.locator('#to').selectOption('Pond');assert.equal(await page.locator('#route').textContent(),'No route');}},
{name:"evening-journal",run:async(page,downloadFile)=>{await page.locator('#save').click();await page.getByRole('button',{name:'Edit 1'}).click();await page.locator('#body').fill('Revised quiet garden note.');await page.locator('#save').click();await page.getByRole('button',{name:'Delete 1'}).click();await page.locator('#undo').click();assert.equal(JSON.parse(await downloadFile('Export journal','evening-journal.json'))[0].body,'Revised quiet garden note.');}}
  ];
  const reviewed = new Map();
  const originalLines=array.slice(2,-2).split('\n');
  assert.equal(originalLines.length,catalog.components.length);
  for (const line of originalLines) {
    const match=/^\{name:"([^"]+)",run:(async\(page,downloadFile\)=>\{.*\})\},?$/.exec(line);
    assert.ok(match,'Unexpected reviewed test declaration format');
    assert.ok(!reviewed.has(match[1]),'Duplicate original test');
    reviewed.set(match[1],match[2]);
  }
  assert.deepEqual([...reviewed.keys()],catalog.components.map(c=>c.slug));
  assert.equal(tests.length,22);
  assert.deepEqual(tests.map(t=>t.name),catalog.components.map(c=>c.slug).filter(slug=>!HELD.includes(slug)));
  for(const t of tests) {
    assert.deepEqual(sorted(Object.keys(t)),['name','run']);
    assert.equal(typeof t.run,'function');
    assert.equal(t.run.toString(),reviewed.get(t.name),'Static original test body differs: '+t.name);
  }
  return new Map(tests.map(t=>[t.name,t.run]));
}

function makeFixture(component, entry) {
  const { slug, script, style } = component;
  const original = regularFile(path.join(root, slug, component.entry)).toString('utf8');
  assert.equal((original.match(/<figure\b[\s\S]*?<\/figure>/gi) || []).length, 1,
    slug + ': exactly one original cover-art figure expected');
  // This ephemeral host fixture is not shipped, nor copied into any archive.
  // Preserve the actual existing controls and native input attributes; remove
  // art and fan branding outside the interactive mechanism.
  let html = original.replace(/<figure\b[\s\S]*?<\/figure>/gi, '');
  assert.equal((html.match(/<title>[\s\S]*?<\/title>/gi) || []).length, 1);
  html = html.replace(/<title>[\s\S]*?<\/title>/i, '<title>Installed browser contract: ' + slug + '</title>');
  assert.equal((html.match(/<header>[\s\S]*?<\/header>/gi) || []).length, 1);
  html = html.replace(/<header>[\s\S]*?<\/header>/i, '<header><span>INSTALLED CODE CONTRACT</span></header>');
  assert.equal((html.match(/<footer>[\s\S]*?<\/footer>/gi) || []).length, 1);
  html = html.replace(/<footer>[\s\S]*?<\/footer>/i, '<footer><span>LOCAL TEST FIXTURE / NO ARTWORK</span></footer>');
  const scriptURL = '/runtime/' + slug + '/' + script;
  const styleURL = '/runtime/' + slug + '/' + style;
  assert.equal(html.split('src="' + script + '"').length, 2);
  assert.equal(html.split('href="' + style + '"').length, 2);
  html = html.replace('src="' + script + '"', 'src="' + scriptURL + '"')
             .replace('href="' + style + '"', 'href="' + styleURL + '"');
  assert.equal((html.match(/<script\b/gi) || []).length, 1);
  assert.equal((html.match(/<link\b/gi) || []).length, 1);
  assert.ok(!/<(?:img|picture|figure|audio|video|source|track|object|embed|iframe)\b/i.test(html),
    'Media remains in temporary fixture: ' + slug);
  assert.ok(!/\.webp\b|data:audio\//i.test(html), 'Excluded asset referenced: ' + slug);
  for (const field of entry.requiredDOM) {
    assert.ok(safeId(field.id), 'Unexpected native ID ' + field.id);
    const tag = (html.match(/<[a-z][^>]*>/gi) || []).filter(x => x.includes('id="' + field.id + '"'));
    assert.equal(tag.length, 1, slug + ': required native host ID missing or duplicated: ' + field.id);
    assert.equal(tag[0].match(/^<([a-z][a-z0-9-]*)/i)[1].toLowerCase(), field.element.toLowerCase(),
      slug + ': required native tag changed: ' + field.id);
  }
  return { html, scriptURL, styleURL, fixtureURL: '/fixture/' + slug + '/index.html' };
}

function sourceAudit() {
  const audit = readJSON(auditPath), libraryManifest = readJSON(path.join(root,'package.json'));
  assert.equal(libraryManifest.name,'@'+SCOPE+'/firefly-wedding-fan-ui');
  const catalog = {components:libraryManifest.files.filter(slug=>safeSlug(slug)&&fs.existsSync(path.join(root,slug,'package.json'))).map(slug=>{
    const p=readJSON(path.join(root,slug,'package.json'));
    assert.equal(p.name,'@'+SCOPE+'/firefly-'+slug);
    assert.equal(p.version,'0.1.0');
    const entry='index.html',script=slug+'.js',style=slug+'.css';
    for(const filename of [entry,script,style])assert.ok(p.files.includes(filename),'Missing original manifest entry '+slug+'/'+filename);
    return {slug,entry,script,style};
  })};
  assert.equal(audit.schemaVersion, 1);
  assert.equal(audit.sourceBaseline, BASELINE);
  assert.equal(audit.repo, REPO);
  assert.equal(audit.version, '0.1.0');
  assert.equal(audit.umbrellaBaseName, 'firefly-wedding-fan-ui');
  assert.equal(audit.currentControls, catalog.components.length);
  assert.equal(catalog.components.length, 25);
  const catalogEntries = new Map(catalog.components.map(c => [c.slug, c]));
  assert.equal(catalogEntries.size, catalog.components.length);
  assert.deepEqual(sorted(audit.held.map(x => x.slug)), HELD);
  assert.equal(audit.eligible.length,22);
  const all = [...audit.eligible, ...audit.held];
  assert.equal(new Set(all.map(e => e.slug)).size, all.length);
  assert.deepEqual(sorted(all.map(e => e.slug)), sorted(catalogEntries.keys()));
  assert.equal(sha256(regularFile(path.join(root, 'LICENSE'))), audit.licenseSha256);
  for (const entry of all) {
    const c = catalogEntries.get(entry.slug);
    assert.ok(safeSlug(c.slug));
    assert.equal(c.entry, 'index.html');
    assert.equal(c.script, c.slug + '.js');
    assert.equal(c.style, c.slug + '.css');
    const expected = [c.slug + '/' + c.script, c.slug + '/' + c.style];
    assert.deepEqual(sorted(Object.keys(entry.sourceFiles)), sorted(expected));
    for (const relative of expected) {
      assert.match(entry.sourceFiles[relative], /^[0-9a-f]{64}$/);
      assert.equal(sha256(regularFile(path.join(root, relative))), entry.sourceFiles[relative], 'Source audit mismatch: ' + relative);
    }
  }
  for (const entry of audit.eligible) {
    assert.equal(entry.baseName, 'firefly-' + entry.slug);
    assert.ok(safeSlug(entry.baseName));
    assert.ok(Array.isArray(entry.requiredDOM) && entry.requiredDOM.length > 0);
    assert.equal(new Set(entry.requiredDOM.map(f => f.id)).size, entry.requiredDOM.length);
  }
  for(const e of audit.eligible){
    const js=regularFile(path.join(root,e.slug,e.slug+'.js')).toString('utf8');
    assert.ok(!/\b(?:AudioContext|webkitAudioContext|speechSynthesis|SpeechSynthesisUtterance|new\s+Audio|HTMLAudioElement)\b|data:audio\//i.test(js),'Audio/speech runtime not permitted: '+e.slug);
  }
  const tests = extractTests(catalog);
  const fixtures = new Map(audit.eligible.map(entry => [entry.slug, makeFixture(catalogEntries.get(entry.slug), entry)]));
  return { audit, catalogEntries, tests, fixtures };
}

function installExact(work, archives, audit, baseName, entries, umbrella) {
  assert.ok(safeSlug(baseName));
  const archive = path.join(archives, 'github', SCOPE, 'archives', SCOPE + '-' + baseName + '-' + audit.version + '.tgz');
  assert.ok(fs.lstatSync(archive).isFile() && !fs.lstatSync(archive).isSymbolicLink(), 'Exact GitHub tarball required: ' + archive);
  const consumer = path.join(work, 'install-' + baseName);
  fs.mkdirSync(consumer);
  fs.writeFileSync(path.join(consumer,'package.json'), '{"name":"private-local-firefly-wedding-consumer","private":true,"version":"0.0.0"}\n');
  const result = spawnSync('npm', ['install', '--offline', '--ignore-scripts', '--no-audit', '--no-fund', '--no-package-lock', '--no-save', archive], {
    cwd: consumer, encoding: 'utf8', timeout: 120000, maxBuffer: 4*1024*1024,
    env: {...process.env, npm_config_offline:'true',npm_config_audit:'false',npm_config_fund:'false',
      npm_config_update_notifier:'false',npm_config_cache:path.join(work,'npm-cache')}
  });
  assert.equal(result.status, 0, 'Offline install failed: ' + baseName + '\n' + (result.stderr || String(result.error || '')));
  const installed = path.join(consumer, 'node_modules', '@' + SCOPE, baseName);
  assert.equal(fs.realpathSync(installed), installed, 'Installed package must not redirect through symlink');
  const expectedFiles = ['LICENSE', 'NOTICE.md', 'README.md', 'package.json'];
  for (const e of entries) for (const src of Object.keys(e.sourceFiles))
    expectedFiles.push(umbrella ? src : src.slice(e.slug.length + 1));
  assert.deepEqual(sorted(walk(installed)), sorted(expectedFiles), 'Exact installed original-code allowlist: ' + baseName);
  const p = readJSON(path.join(installed,'package.json'));
  assert.equal(p.name, '@' + SCOPE + '/' + baseName);
  assert.equal(p.version, audit.version);
  assert.equal(p.license, 'MIT');
  assert.equal(p.publishConfig.registry, 'https://npm.pkg.github.com');
  assert.ok(!p.dependencies || Object.keys(p.dependencies).length === 0, 'Unexpected runtime dependencies');
  assert.equal(sha256(regularFile(path.join(installed,'LICENSE'))), audit.licenseSha256);
  return installed;
}

function exactRuntime(installed, entry, component, umbrella) {
  const data = {};
  for (const [src, expected] of Object.entries(entry.sourceFiles)) {
    const relative = umbrella ? src : src.slice(entry.slug.length + 1);
    const bytes = regularFile(path.join(installed, relative));
    assert.equal(sha256(bytes), expected, 'Installed source audit mismatch: ' + src);
    assert.deepEqual(bytes, regularFile(path.join(root, src)), 'Installed/source byte mismatch: ' + src);
    if (src.endsWith('/' + component.script)) data.script = bytes;
    else if (src.endsWith('/' + component.style)) data.style = bytes;
    else assert.fail('Unexpected audited path: ' + src);
  }
  assert.ok(data.script && data.style, 'Installed script and CSS required');
  return data;
}

const listen = server => new Promise((resolve,reject) => {
  server.once('error',reject);server.listen(0,'127.0.0.1',resolve);
});
const close = server => new Promise(resolve => server.close(resolve));

async function exercise({audit,catalogEntries,tests,fixtures}) {
  const mode = process.env.FIREFLY_WEDDING_MODE, archiveRoot = process.env.FIREFLY_WEDDING_ARCHIVES;
  assert.ok(['individual','umbrella'].includes(mode), 'Set FIREFLY_WEDDING_MODE=individual or umbrella');
  assert.ok(archiveRoot, 'Set FIREFLY_WEDDING_ARCHIVES to approved archive output directory');
  const archives = path.resolve(archiveRoot);
  const work = fs.mkdtempSync(path.join(os.tmpdir(),'firefly-wedding-installed-'));
  let browser, server;
  try {
    // The request allowlist is built exclusively from bytes read from the
    // independently npm-installed packages; source is used only for comparison
    // and the temporary HTML host fixture. No source-directory serving occurs.
    const routes = new Map();
    const umbrella = mode === 'umbrella' ? installExact(work,archives,audit,audit.umbrellaBaseName,audit.eligible,true) : null;
    for (const entry of audit.eligible) {
      const c = catalogEntries.get(entry.slug), f = fixtures.get(entry.slug);
      const installed = umbrella || installExact(work,archives,audit,entry.baseName,[entry],false);
      const runtime = exactRuntime(installed, entry, c, Boolean(umbrella));
      routes.set(f.fixtureURL,{body:Buffer.from(f.html),type:'text/html; charset=utf-8'});
      routes.set(f.scriptURL,{body:runtime.script,type:'application/javascript; charset=utf-8'});
      routes.set(f.styleURL,{body:runtime.style,type:'text/css; charset=utf-8'});
    }
    assert.equal(routes.size, audit.eligible.length * 3, 'Every route must be unique');
    server = http.createServer((req,res) => {
      const target = routes.get(req.url);
      if (req.method !== 'GET' || !target) {res.writeHead(req.url === '/favicon.ico' ? 204 : 404);res.end();return;}
      res.writeHead(200,{'Content-Type':target.type,'Content-Length':target.body.length,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
      res.end(target.body);
    });
    await listen(server);
    const origin = 'http://127.0.0.1:' + server.address().port;
    const { chromium } = require(process.env.PLAYWRIGHT_MODULE || path.resolve(__dirname,'test-runtime/node_modules/playwright'));
    browser = await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ?
      {executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE} : {})});
    let browserCases=0, responseChecks=0;
    const failures=[];
    for (const entry of audit.eligible) {
      const c = catalogEntries.get(entry.slug), f=fixtures.get(entry.slug);
      const run = tests.get(entry.slug);
      for (const width of [930,390,320]) {
        const page = await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference',acceptDownloads:true});
        const errors=[], unexpected=[];
        page.on('pageerror', error=>errors.push(error.message));
        const urls = new Set([origin+f.fixtureURL,origin+f.scriptURL,origin+f.styleURL,origin+'/favicon.ico']);
        await page.route('**/*',route=>{
          const url = route.request().url();
          if (urls.has(url) || url.startsWith('blob:'+origin+'/')) return route.continue();
          unexpected.push(url);
          return route.abort('blockedbyclient');
        });
        page.setDefaultTimeout(15000);
        try {
          const js = page.waitForResponse(r=>r.url()===origin+f.scriptURL);
          const css = page.waitForResponse(r=>r.url()===origin+f.styleURL);
          const [scriptResponse,styleResponse] = await Promise.all([js,css,page.goto(origin+f.fixtureURL,{waitUntil:'load'})]);
          for (const [response,route] of [[scriptResponse,f.scriptURL],[styleResponse,f.styleURL]]) {
            assert.equal(response.status(),200);
            assert.deepEqual(await response.body(),routes.get(route).body,'Actual browser response not installed archive bytes: '+route);
            responseChecks++;
          }
          const assets = await page.evaluate(()=>({
            script:document.querySelector('script[src]')?.src,
            style:document.querySelector('link[rel=stylesheet]')?.href,
            stylesheets:[...document.styleSheets].map(s=>s.href),
            media:document.querySelectorAll('img,picture,figure,audio,video,iframe,object,embed').length
          }));
          assert.equal(assets.script,origin+f.scriptURL);
          assert.equal(assets.style,origin+f.styleURL);
          assert.ok(assets.stylesheets.includes(origin+f.styleURL),'Installed CSS did not load');
          assert.equal(assets.media,0,'Temporary browser fixture has excluded media');
          for (const field of entry.requiredDOM) {
            const el=page.locator('[id='+JSON.stringify(field.id)+']');
            assert.equal(await el.count(),1,'Required native element missing: '+field.id);
            assert.equal(await el.evaluate(e=>e.localName),field.element.toLowerCase());
          }
          assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'Horizontal overflow at '+width);
          const downloadFile=async(button,filename)=>{
            const [dl]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:button}).click()]);
            assert.equal(dl.suggestedFilename(),filename);
            assert.equal(await dl.failure(),null,'Actual local download failed');
            const saved=await dl.path();
            assert.ok(saved,'Download bytes missing');
            return fsp.readFile(saved,'utf8');
          };
          await run(page,downloadFile);
          assert.deepEqual(errors,[],'Browser page errors');
          assert.deepEqual(unexpected,[],'Unexpected runtime request');
          browserCases++;
          console.log(mode,entry.slug,width,'PASS actual installed archive response bytes and original action contract');
        } catch(error) {
          failures.push(entry.slug+' '+width+': '+(error.stack||error.message));
          console.error(failures.at(-1));
        } finally {await page.close();}
      }
    }
    assert.equal(failures.length,0,failures.join('\n'));
    assert.equal(browserCases,audit.eligible.length*3);
    assert.equal(responseChecks,browserCases*2);
    console.log(mode,browserCases,'installed browser cases;',audit.eligible.length*2,'exact installed JS/CSS matches;',responseChecks,'exact browser JS/CSS response comparisons.');
  } finally {
    await browser?.close();
    if (server?.listening) await close(server);
    fs.rmSync(work,{recursive:true,force:true});
  }
}

try {
  const validated=sourceAudit();
  console.log('PASS exact source/test audit and private art-free host fixture construction:',validated.audit.eligible.length,'eligible; held:',validated.audit.held.map(e=>e.slug).join(', '));
  if (!STATIC_ONLY) exercise(validated).catch(error=>{console.error(error);process.exitCode=1;});
} catch(error) {console.error(error);process.exitCode=1;}

