const { chromium } = require('/root/apps/genius-prep/node_modules/playwright');
(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage();
  await pg.goto('file:///root/apps/me/cv/v5-swiss/cv-fr-ai.html', { waitUntil: 'networkidle', timeout: 30000 });
  await pg.waitForTimeout(1500); // laisser charger les fonts
  await pg.pdf({ path: '/root/apps/me/cv/output/Ichai_Wizman_CV_IA_FR.pdf', format: 'A4', printBackground: true, margin:{top:0,bottom:0,left:0,right:0} });
  await pg.setViewportSize({ width: 900, height: 1273 });
  await pg.screenshot({ path: '/root/apps/me/cv/output/cv_fr_ai_preview.png', fullPage: true });
  console.log('OK');
  await b.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
