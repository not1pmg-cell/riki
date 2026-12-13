"""Isolated UI smoke tests; no production API or Telegram connection."""
import argparse, base64, io, json, re
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
VIEWS=[(320,568),(390,844),(425,900),(575,997),(768,1024),(1539,959),(1920,1080)]
STUB="""window._store={};window._tg={haptics:0,full:0};window.Telegram={WebApp:{initData:'fixture',ready(){window._tg.ready=true},expand(){},BackButton:{onClick(f){window._tg.back=f},hide(){},show(){}},onEvent(){},HapticFeedback:{selectionChanged(){window._tg.haptics++}},requestFullscreen(){window._tg.full++},safeAreaInset:{top:8,bottom:6},contentSafeAreaInset:{top:4,bottom:2}}};Object.defineProperty(window,'localStorage',{value:{getItem:k=>window._store[k]??null,setItem:(k,v)=>{window._store[k]=v}}});window.fetch=async(url,options)=>{if(url!='/api/studio/session'||options.headers['X-Init-Data']!=='fixture')throw Error('Unexpected request');return {ok:true,json:async()=>({authenticated:true})}};"""
def run(root,out,mock=False,chromium=None):
 html=(root/'index.html').read_text().replace('<script src="https://telegram.org/js/telegram-web-app.js" defer></script>','')
 png=io.BytesIO();Image.new('RGBA',(42,44),(160,145,220,255)).save(png,format='PNG')
 for path in sorted(set(re.findall(r'src="(assets/[^"<>]+\.png)"',html))):
  data=png.getvalue() if mock else (root/path).read_bytes();html=html.replace(path,'data:image/png;base64,'+base64.b64encode(data).decode())
 out.mkdir(parents=True,exist_ok=True);results=[]
 with sync_playwright() as p:
  browser=p.chromium.launch(**({'executable_path':chromium} if chromium else {}),args=['--no-sandbox'])
  for w,h in VIEWS:
   ctx=browser.new_context(viewport={'width':w,'height':h},reduced_motion='reduce');page=ctx.new_page();page.set_default_timeout(2500);checks=[];errors=[];requests=[]
   page.on('pageerror',lambda e:errors.append(str(e)))
   def block(route):requests.append(route.request.url);route.abort()
   page.route('**/*',block)
   def check(name,ok):checks.append({'name':name,'pass':bool(ok)})
   def click(sel):page.locator(sel).click()
   def nav(id):click(f'nav [data-go={id}]')
   def main(id):click(f'main [data-go={id}]')
   def screen(id):
    check('screen '+id,page.locator('main h1').is_visible() and page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'))
   def back():page.evaluate('window._tg.back()')
   try:
    page.evaluate('()=>{'+STUB+'}');page.set_content(html,wait_until='load');page.wait_for_function('window._tg.ready===true');check('SDK initialized',True)
    check('safe area',page.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--top').trim()==='12px'"));page.wait_for_function("document.querySelectorAll('nav .has-nav-art').length===5");check('nav images',True)
    for id in ['home','backpack','invite','leader','earn']:nav(id);screen(id)
    nav('backpack');click('[data-action=collection-help]');check('collection help',page.locator('dialog').is_visible());back();check('help back',not page.locator('dialog').is_visible());click('[data-gift="0"]');check('save local sample','Saved · remove' in page.locator('[data-gift="0"]').inner_text())
    nav('invite');click('[data-action=share]');check('invite help',page.locator('dialog').is_visible());click('#close');check('close modal',not page.locator('dialog').is_visible())
    nav('earn');page.locator('[data-task=palette]').check();nav('leader');check('local progress',page.locator('progress').get_attribute('value')=='1')
    click('header [data-go=profile]');screen('profile');page.wait_for_function("document.querySelector('#sessionStatus')?.textContent.startsWith('Telegram session verified')");check('session fixture',True);main('settings');screen('settings');check('switch style',page.locator('.pref-switch').count()==2);page.locator('#reduce').check();check('motion preference',page.locator('html').evaluate("x=>x.classList.contains('reduce')"));page.locator('#haptics').uncheck();before=page.evaluate('window._tg.haptics');back();check('settings back',page.locator('h1').inner_text()=='Profile');main('settings');check('haptics off persisted',not page.locator('#haptics').is_checked() and page.evaluate('window._tg.haptics')==before);click('[data-action=fullscreen]');check('fullscreen fixture',page.evaluate('window._tg.full')==1);click('[data-lang=uz]');check('language switch',page.locator('html').get_attribute('lang')=='uz');nav('leader');check('progress translation','ta mashqdan' in page.locator('main').inner_text());nav('invite');check('invite translation','Ulashish haqida' in page.locator('main').inner_text());click('header [data-go=profile]');main('settings');click('[data-lang=en]');check('English restored',page.locator('h1').inner_text()=='Settings')
    nav('home');main('studio');screen('studio');click('[data-exercise=palette]');check('exercise modal',page.locator('dialog').is_visible());back();check('exercise modal back',not page.locator('dialog').is_visible())
    for hub,children in [('playhub',['rocket','mines','crafts','upgrade','plinko','dice','spins','race']),('pvphub',['pvp','tvt'])]:
     nav('home');main(hub);screen(hub);title=page.locator('h1').inner_text()
     for child in children:
      main(child);screen(child);click('[data-action=study]');check('animation trigger '+child,page.locator('.study-stage').evaluate("x=>x.classList.contains('study-run')"));back();check('context back '+child,page.locator('h1').inner_text()==title)
    check('no unexpected network',not requests);check('no JS exceptions',not errors)
   except Exception as e:errors.append(str(e))
   results.append({'viewport':[w,h],'passed':sum(c['pass'] for c in checks),'total':len(checks),'checks':checks,'errors':errors,'blocked_requests':requests});print(w,h,results[-1]['passed'],len(checks),errors,flush=True);(out/'results.json').write_text(json.dumps({'asset_mode':'mock PNGs' if mock else 'repository PNGs','telegram_mode':'mock SDK/session','viewports':results},indent=2));ctx.close()
  browser.close()
 (out/'results.json').write_text(json.dumps({'asset_mode':'mock PNGs' if mock else 'repository PNGs','telegram_mode':'mock SDK/session','viewports':results},indent=2));return int(any(r['errors'] or r['passed']!=r['total'] for r in results))
if __name__=='__main__':
 a=argparse.ArgumentParser();a.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[1]);a.add_argument('--out',type=Path,default=Path('visual-results'));a.add_argument('--mock-assets',action='store_true');a.add_argument('--chromium');args=a.parse_args();raise SystemExit(run(args.root,args.out,args.mock_assets,args.chromium))
