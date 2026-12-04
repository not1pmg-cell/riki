# Cases (Box) — Playwright testlari: ochish, aylanish vaqti, natija oynalari, Sell/Keep, Top Up, Not This Time, ikki marta bosish
import asyncio, json
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await b.new_page(viewport={'width':390,'height':766}, has_touch=True)
        errs=[]; pg.on('pageerror',lambda e: errs.append(str(e))); pg.on('console',lambda m: m.type=='error' and 'net::' not in m.text and errs.append('console: '+m.text))
        await pg.route('**/*', lambda r: r.abort() if not r.request.url.startswith('http://localhost') else r.continue_())
        await pg.goto('http://localhost:8765/index.html'); await pg.wait_for_timeout(1500)
        E=pg.evaluate; bugs=[]
        await E("document.getElementById('splash')&&document.getElementById('splash').remove();S.bal=0;S.inv=[];renderBal();go('home')")
        # 1 uy sahifasi: tartib va narxlar
        names=await E("[...document.querySelectorAll('#boxGrid .bx[data-box] .ft b')].map(e=>e.textContent)")
        exp=['Free','Farm','Winter','Heaven','Hell','Movie','Telegram','Space','18+','Money','Pepe','Black','Onyx Black','Arm','Heart','Perfume','Oscar','Ring','Gem','Peach','Kitty','Cap','Epic','VIP','Elite']   # 578/580.mp4
        if names[:len(exp)]!=exp: bugs.append('home order '+str(names))
        # 2 balans yetmaydi → Top Up Balance
        await E("RIKI.openBox('black')"); await pg.wait_for_timeout(500)
        t=await E("(document.getElementById('bxTop')||{}).textContent||''"); print('no bal btn',t)
        if 'Top Up' not in t: bugs.append('no Top Up when balance 0')
        # 3 balans bilan ochish
        await E("S.bal=100;renderBal();RIKI.openBox('black')"); await pg.wait_for_timeout(400)
        t=await E("document.getElementById('bxGo').textContent.trim()"); print('btn',t)
        if not t.startswith('Open for 20'): bugs.append('open btn '+t)
        t0=await E("performance.now()")
        await E("document.getElementById('bxGo').click();document.getElementById('bxGo').click()")
        await pg.wait_for_timeout(700); sk=await E("document.getElementById('bxGo').className"); print('during',sk)
        if 'skip' not in sk: bugs.append('no Skip during spin: '+sk)
        for i in range(80):
            await pg.wait_for_timeout(100)
            if await E("['rwM','lsM'].some(i=>document.getElementById(i).classList.contains('on'))"): break
        dt=await E("performance.now()")-t0; print('sheet after ms',round(dt))
        if not 4500<dt<6500: bugs.append(f'result sheet at {dt:.0f}ms (093753.mp4: ≈0.5 s Processing + 4.4 s + 0.4 s)')
        bal=await E("S.bal"); print('bal',bal)
        if abs(bal-80)>1e-6 and not await E("document.getElementById('rwM').classList.contains('on')&&!document.querySelector('#rwM .rwt.bx')"): 
            if bal>80+1e-6 and await E("!!document.querySelector('#rwM .rwt.bx')"): bugs.append('gift win but balance changed')
        if await E("S.cnt.box")!=1: bugs.append('double open (cnt=%s)'%await E("S.cnt.box"))
        # 4 natija oynasi tugmalari
        if await E("!!document.querySelector('#rwM .rwt.bx')"):
            n0=await E("S.inv.length"); await pg.click('#rwM [data-a=keep]'); await pg.wait_for_timeout(300)
            if await E("S.inv.length")!=n0: bugs.append('keep changed inv')
            # sell
            it=await E("S.inv[0]&&S.inv[0].id"); await E("RIKI_RW('box',S.inv[0],0)"); await pg.wait_for_timeout(500)
            sl=await E("document.querySelector('#rwM [data-a=sell]').textContent"); b0=await E("S.bal")
            await pg.click('#rwM [data-a=sell]'); await pg.wait_for_timeout(300); b1=await E("S.bal"); print('sell',sl,b0,'->',b1)
            if await E(f"!!S.inv.find(x=>x.id==='{it}')"): bugs.append('sold item still in backpack')
            import re
            v=float(re.findall(r'[0-9.]+',sl.replace(',',''))[0])
            if abs((b1-b0)-v)>0.011: bugs.append(f'sell paid {b1-b0} != label {v}')
        elif await E("document.getElementById('rwM').classList.contains('on')"):
            await pg.click('#rwM [data-a=keep]'); await pg.wait_for_timeout(300)
        # 5 Not This Time → Try Again
        await E("closeM('rwM');closeM('lsM');S.bal=5;renderBal();RIKI.openBox('farm')"); await pg.wait_for_timeout(300)
        await E("loseSheet(0.1)"); await pg.wait_for_timeout(500)
        tt=await E("document.getElementById('lsTry').textContent.trim()"); print('lose',tt)
        if not tt.startswith('Try Again for 0.1'): bugs.append('try again text '+tt)
        await pg.click('#lsTry'); await pg.wait_for_timeout(200)
        if await E("document.getElementById('lsM').classList.contains('on')"): bugs.append('lose sheet not closed on Try Again')
        await pg.wait_for_timeout(1500); await E("closeM('rwM');closeM('lsM')")
        # 6 Farm BOOST
        await E("RIKI.openBox('farm')"); await pg.wait_for_timeout(300)
        await pg.click('#bsP'); await pg.wait_for_timeout(200); t=await E("document.getElementById('bxGo').textContent.trim()"); print('boost',t)
        if not t.startswith('Open for 0.3'): bugs.append('boost x3 btn '+t)
        print('errors',errs); bugs+=errs
        print('BUGS',json.dumps(bugs))
        await b.close()
asyncio.run(main())
