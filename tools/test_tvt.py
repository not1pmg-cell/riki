# TvT — Playwright testlari (mahalliy rejim): qo'shilish, tugma matnlari, o'yin, natija varag'i +1.57 s, to'lov, overlay/toast yo'qligi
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
        await E("document.getElementById('splash')&&document.getElementById('splash').remove();window.LIVE_HOOK&&(window.LIVE_HOOK.on=()=>false);document.head.insertAdjacentHTML('beforeend','<style>#offLv{display:none!important}</style>');S.bal=100;renderBal();go('tvt');tvReset()")
        await pg.wait_for_timeout(400)
        t=await E("[document.querySelector('#tvt .jice').textContent.trim(),document.querySelector('#tvt .jfire').textContent.trim()]"); print('btns',t)
        if t!=['Join Ice','Join Fire']: bugs.append('empty btns '+str(t))
        await E("BS.tv.mode='coin';BS.tv.inp.value='10';BS.tv.inp.dispatchEvent(new Event('input'))")
        await pg.click('#tvt .jice'); await pg.wait_for_timeout(400)
        mine=await E("TV.ice.find(p=>p.me)"); print('mine',mine,'bal',await E("S.bal"))
        if not mine: bugs.append('join ice failed')
        if abs(await E("S.bal")-90)>1e-6: bugs.append('bal not debited')
        t=await E("document.querySelector('#tvt .jice').textContent.trim()")
        if t!='Add to Ice': bugs.append('after join '+t)
        await E("TV.fire.push({name:'Fire',bot:true,amt:10});tvRender(true)")
        n0=await E("document.querySelectorAll('#tvRows .trow2').length"); first=await E("document.querySelector('#tvRows .trow2').classList.contains('me')")
        if not first: bugs.append('own row not first')
        await E("tvPlay()")
        for i in range(120):
            await pg.wait_for_timeout(100)
            if await E("TV.phase==='done'"): break
        tdone=await E("performance.now()")
        if await E("document.getElementById('resOv').classList.contains('on')"): bugs.append('overlay shown')
        for i in range(100):
            await pg.wait_for_timeout(50)
            if await E("document.getElementById('tvRM').classList.contains('on')"): break
        dt=await E("performance.now()")-tdone; print('sheet after',round(dt))
        if not await E("document.getElementById('tvRM').classList.contains('on')"): bugs.append('result sheet not shown')
        elif not (3400<dt<4300): bugs.append(f'sheet delay {dt:.0f} (3 s fill + 0.7)')
        h=await E("document.querySelector('#tvRT b').textContent"); g=await E("document.querySelector('#tvRM .tr3-you .g').textContent"); print(h,g,'bal',await E("S.bal"))
        w=await E("TV.win"); print('win',w)
        if h!=('Ice' if w=='ice' else 'Fire')+' wins!': bugs.append('title '+h)
        exp=110 if w=='ice' else 90
        if w=='ice' and '+10.00' not in g: bugs.append('gain '+g)
        if w=='fire' and '10.00' not in g: bugs.append('loss '+g)
        if abs(await E("S.bal")-exp)>0.01: bugs.append('payout bal %s'%await E("S.bal"))
        # qatorni ochish
        await E("closeM('tvRM')")
        await E("tvRound({id:5,win:'fire',i:5,f:10,pl:[{name:'A',team:'fire',amt:10},{name:'B',team:'ice',amt:5}]})"); await pg.wait_for_timeout(300)
        await pg.click('#tvRB .tr3-r >> nth=0'); await pg.wait_for_timeout(150)
        if not await E("document.querySelector('#tvRB .tr3-rw').classList.contains('op')"): bugs.append('row expand')
        await E("closeM('tvRM')")
        # 2-raund, tablar, raund o'rtasida boshqa ekranga o'tib qaytish
        await E("tvReset();TV.ice.push({name:'Ice',bot:true,amt:5});TV.fire.push({name:'Fire',bot:true,amt:5});tvRender(true)")
        for t in ('ice','fire','all'):
            await E(f"document.querySelector('#tvt .tabs3 [data-f={t}]')?.click()"); await pg.wait_for_timeout(100)
            n=await E("document.querySelectorAll('#tvRows .trow2').length")
            if n<1: bugs.append('tab '+t+' empty')
        await E("tvPlay()"); await pg.wait_for_timeout(1500); await E("go('home')"); await pg.wait_for_timeout(800); await E("go('tvt')")
        for i in range(140):
            await pg.wait_for_timeout(100)
            if await E("TV.phase==='done'||TV.phase==='wait'"): break
        if await E("TV.phase")=='play': bugs.append('round stuck after reopen')
        print('errors',errs); bugs+=errs
        print('BUGS',json.dumps(bugs))
        await b.close()
asyncio.run(main())
