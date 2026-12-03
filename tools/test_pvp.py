# PvP — Playwright testlari (mahalliy rejim): qo'shilish, tugma matnlari, taymer pilli, aylanish 8.8 s, Winner oynasi 10.1 s, to'lov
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
        await E("document.getElementById('splash')&&document.getElementById('splash').remove();window.LIVE_HOOK&&(window.LIVE_HOOK.on=()=>false);document.head.insertAdjacentHTML('beforeend','<style>#offLv{display:none!important}</style>');S.bal=100;renderBal();go('pvp');pvReset()")
        await pg.wait_for_timeout(500)
        t=await E("document.getElementById('pvJoin').textContent"); print('empty btn',t)
        if t!='Join the Battle': bugs.append('empty btn '+t)
        if await E("document.querySelector('#pvPl .vwait.pb')?.textContent")!='Place Bet': bugs.append('empty list text')
        if await E("document.getElementById('pvTimer').textContent")!='WAITING': bugs.append('timer not WAITING')
        # dock pastda (nav ustida)
        d=await E("[document.querySelector('#pvp .dock').getBoundingClientRect().bottom, document.querySelector('nav').getBoundingClientRect().top]")
        if abs(d[1]-d[0]-13)>3: bugs.append(f'dock not 13px above nav {d}')   # 210132.mp4
        # qo'shilish
        await E("PV.pl.push({name:'PvP',amt:3.3,bot:true,c:PAL[0]});pvRender(true)")
        await E("BS.pv.mode='coin';BS.pv.inp.value='10';BS.pv.inp.dispatchEvent(new Event('input'))")
        await pg.click('#pvJoin'); await pg.wait_for_timeout(400)
        me=await E("PV.pl.find(p=>p.me)"); print('me',me, 'bal',await E("S.bal"))
        if not me or abs(me['amt']-10)>1e-6: bugs.append('join failed '+str(me))
        if abs(await E("S.bal")-90)>1e-6: bugs.append('bal not debited')
        t=await E("document.getElementById('pvJoin').textContent")
        if t!='Increase Your Bet': bugs.append('after join btn '+t)
        # Increase: oyna ochilmaydi, paneldagi summa qo'shiladi
        await E("BS.pv.inp.value='5';BS.pv.inp.dispatchEvent(new Event('input'))"); await pg.click('#pvJoin'); await pg.wait_for_timeout(300)
        if await E("document.getElementById('incM').classList.contains('on')"): bugs.append('Increase sheet opened')
        if abs(await E("PV.pl.find(p=>p.me).amt")-15)>1e-6: bugs.append('increase not added')
        await E("PV.pl.find(p=>p.me).amt=10;S.bal+=5")
        tm=await E("document.getElementById('pvTimer').textContent"); print('timer',tm)
        if not tm.startswith('00:'): bugs.append('no countdown '+tm)
        # aylanish
        await E("PV.end=Date.now()+50"); await pg.wait_for_timeout(1000)
        ph=await E("PV.phase"); t=await E("[document.getElementById('pvJoin').textContent,document.getElementById('pvJoin').className,document.getElementById('pvTimer').textContent]"); print('spin',ph,t)
        if ph!='spin': bugs.append('no spin')
        if 'dis' not in t[1] or t[0]!='Increase Your Bet' or t[2]!='LIVE': bugs.append('spin state '+str(t))
        x1=await E("document.getElementById('pvTrack').style.transform"); await pg.wait_for_timeout(1000); x2=await E("document.getElementById('pvTrack').style.transform"); print(x1,x2)
        if x1==x2: bugs.append('strip not moving')
        await pg.wait_for_timeout(11000)
        if await E("document.getElementById('gdM').classList.contains('on')"): bugs.append('winner sheet too early')
        await pg.wait_for_timeout(2300)
        on=await E("document.getElementById('gdM').classList.contains('on')"); disp=await E("getComputedStyle(document.getElementById('gdM')).display"); print('winner sheet',on,disp)
        if not on or disp=='none': bugs.append('winner sheet not shown')
        w=await E("PV.winner&&PV.winner.me"); bal=await E("S.bal"); print('me won',w,'bal',bal)
        if w and abs(bal-(90+13.3))>0.01: bugs.append(f'payout {bal}')
        nm=await E("document.querySelector('#gdB .gd2-win .n b').textContent")
        if w and nm!='You': bugs.append('winner name '+nm)
        # History: raund tarixga tushadi, qator bosilganda Game details
        await E("closeM('gdM');pvReset()"); await pg.wait_for_timeout(200)
        await pg.click('#hHist'); await pg.wait_for_timeout(400)
        n=await E("document.querySelectorAll('#pfB .ph2r').length"); print('hist rows',n)
        if n<1: bugs.append('pvp history empty')
        else:
            await pg.click('#pfB .ph2r >> nth=0'); await pg.wait_for_timeout(500)
            if not await E("document.getElementById('gdM').classList.contains('on')"): bugs.append('game details not opened')
        await E("document.querySelector('#pvhSeg [data-f=mine]')&&document.querySelector('#pvhSeg [data-f=mine]').click()")
        print('errors',errs); bugs+=errs
        print('BUGS',json.dumps(bugs))
        await b.close()
asyncio.run(main())
