// Dev-only test. Run with node tests/demo.cjs after installing Playwright and Chromium.
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
(async()=>{
 const context=await chromium.launchPersistentContext(process.env.TEST_PROFILE||'',{
  headless:true,executablePath:process.env.CHROME_PATH||undefined,
  viewport:{width:1280,height:960},args:['--disable-background-networking']
 });
 try{
  const page=await context.newPage();
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push('external '+r.url())});
  page.setDefaultTimeout(4000);
  const go=()=>page.goto(pathToFileURL(path.resolve(__dirname,'../handoff.html')).href);
  const click=async name=>page.getByRole('button',{name,exact:true}).click();
  const see=async s=>assert.ok((await page.locator('body').innerText()).includes(s),s);
  const shot=async n=>{
    if(!process.env.SHOTS)return;
    await page.mouse.move(5,5);
    await page.evaluate(()=>window.scrollTo(0,0));
    await page.screenshot({path:path.join(process.env.SHOTS,n+'.png')});
  };
  await go();await shot('01');
  await click('平台实测说明 ↗');await shot('02');await click('关闭');
  await click('确认分工，生成交接单 →');await see('请先补齐');
  await click('填入示例分工');await shot('03');
  await click('确认分工，生成交接单 →');await shot('04');
  await click('以小林的身份接手 →');await shot('05');
  await click('提交核对 →');await see('没有可核对的清单');await shot('06');
  await click('② 缺一项');await shot('07');await click('提交核对 →');await see('请补充或修正「音频接口」');await shot('08');
  await click('③ 完整清单');await shot('09');await click('提交核对 →');await see('核实送达');await shot('10');
  await click('确认验收 ✓');await see('请填写送达凭据');
  await click('填入模拟回执');await page.locator('#ack').check();await shot('11');
  await click('确认验收 ✓');await see('共提交 3 次');await shot('12');
  await click('查看全部记录');await shot('13');await click('关闭');
  const [dl]=await Promise.all([page.waitForEvent('download'),page.locator('#work').getByText('导出交接记录 ↓').click()]);
  const data=await require('fs').promises.readFile(await dl.path(),'utf8');
  assert.match(data,/退回补充 · 音频接口/);assert.match(data,/人工确认送达/);
  if(process.env.SHOTS)await require('fs').promises.writeFile(path.join(process.env.SHOTS,'log.txt'),data);
  await click('撤销验收');await see('核实送达');await click('退回修改');
  await page.locator('#draft').fill('供电：USB-C\n状态灯：绿色\n音频接口：待确认');
  await click('提交核对 →');await see('请补充或修正「音频接口」');
  await go();await click('Sophteam 交接');
  const reply={id:'DL15',rev:1,role:'核对',note:'<img src=x> 缺一项',missing:['状态灯']};
  const send=async x=>{await page.locator('#reply').fill(JSON.stringify(x));await click('校验并记入交接记录')};
  await send({...reply,rev:2});await see('任务编号或轮次不符');
  await send({...reply,role:'验收'});await see('角色、结论或缺项格式错误');
  await send(reply);await see('来源未验证');assert.equal(await page.locator('img').count(),0);
  await click('Sophteam 交接');await send(reply);await see('已导入该角色');await click('关闭');
  await go();await page.setViewportSize({width:390,height:844});await shot('phone');
  const fit=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await fit();await click('更换会议原话');await page.locator('#src').fill('明天前把海报发给小王，写清尺寸、格式。');await click('提取交接字段');
  assert.equal(await page.locator('#task').inputValue(),'海报');await click('填入示例分工');await click('确认分工，生成交接单 →');await fit();
  await click('以小林的身份接手 →');await page.locator('#draft').fill('尺寸：A3\n格式：PDF');await click('提交核对 →');
  await see('小王真的收到');await fit();assert.deepEqual(errors,[]);
  console.log('PASS desktop, mobile, handoff, retry, custom input, export, undo, JSON import and offline checks')
 }finally{await context.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
