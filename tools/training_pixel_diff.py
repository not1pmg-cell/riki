"""Compare actual 390px training captures against existing reference frames.
Reports exact equality and mean absolute RGB difference over the shared crop.
The reference and training states may differ; results are not a 1:1 certification.
"""
from pathlib import Path
import json
from PIL import Image, ImageChops, ImageStat

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'visual-audit'
REFS={
    'home':'frames2/01_home.png',
    'playhub':'frames2/30_playhub.png',
    'rocket':'frames2/13_rocket_waiting_5.png',
    'pvphub':'frames2/14b_pvphub_loaded.png',
    'pvp':'frames2/15_pvp_waiting.png',
    'tvt':'frames2/21_tvt_waiting_for_ice.png',
    'upgrade':'frames2/25_upgrade_select_gifts.png',
    'mines':'frames4/m_62.5.png',
    'spins':'frames2/34_spins.png',
    'plinko':'frames2/37_plinko.png',
    'dice':'frames2/39_dice.png',
    'crafts':'frames2/43_crafts_mode.png',
    'backpack':'frames/14_backpack_empty.png',
    'invite':'frames2/59_invite.png',
    'leader':'frames2/53_leaderboard.png',
    'earn':'frames2/55_earn_daily_tasks.png',
    'profile':'frames2/48_profile.png',
    'winner':'frames2/17_pvp_winner_sheet.png',
    'rewards':'frames2/08_box_balance_increased.png',
    'game-details':'frames2/19_pvp_game_details.png',
}

def normalize(im):
    im=im.convert('RGB')
    crop={
      (582,1044):(6,97,582,1000),
      (596,1054):(8,100,584,1002),
      (600,1056):(16,100,596,986),
    }.get(im.size)
    if crop is None and im.width>=586 and im.height>125:
        crop=(0,122,im.width,im.height-3)
    if crop is not None:
        im=im.crop(crop)
    return im.resize((390,round(im.height*390/im.width)),Image.Resampling.LANCZOS),crop

def compare():
    out=OUT/'pixel-diff'
    out.mkdir(parents=True,exist_ok=True)
    report=[]
    for screen,ref in REFS.items():
        capture=OUT/'reference-captures'/f'390-{screen}.png'
        source=ROOT/ref
        if not source.is_file() or not capture.is_file():
            report.append({'screen':screen,'status':'missing','reference':ref,'capture_exists':capture.is_file()})
            continue
        with Image.open(source) as src:
            original_size=src.size
            reference,crop=normalize(src)
        with Image.open(capture) as src:
            actual=src.convert('RGB')
        size=(min(reference.width,actual.width),min(reference.height,actual.height))
        bounds=(0,0,*size)
        a,b=reference.crop(bounds),actual.crop(bounds)
        diff=ImageChops.difference(a,b)
        count=size[0]*size[1]
        different=sum(1 for px in diff.getdata() if px!=(0,0,0))
        mae=sum(ImageStat.Stat(diff).mean)/3
        diff.save(out/f'{screen}-diff.png')
        a.save(out/f'{screen}-reference.png')
        b.save(out/f'{screen}-capture.png')
        row={'screen':screen,'status':'compared','reference':ref,'reference_original_size':list(original_size),'reference_crop':crop,'normalized_reference_size':list(reference.size),'capture_size':list(actual.size),'compared_size':list(size),'dimensions_equal':reference.size==actual.size,'exact_equal_pixels_pct':round(100*(count-different)/count,4),'different_pixels_pct':round(100*different/count,4),'mean_absolute_rgb_difference_0_255':round(mae,4),'same_state_verified':False}
        report.append(row)
        print(screen,row['different_pixels_pct'],'percent different; state not verified')
    payload={'method':'Exact RGB difference after existing repository reference crop conventions; shared top-left crop, no masked pixels.','warning':'Training branding, data, modal state, timestamps and reference viewport can differ. No pixel-perfect claim.','compared':sum(x['status']=='compared' for x in report),'results':report}
    (out/'report.json').write_text(json.dumps(payload,indent=2),encoding='utf-8')
    print('Pixel comparisons:',payload['compared'],'/',len(REFS))
    return int(payload['compared'] != len(REFS))

if __name__=='__main__':
    raise SystemExit(compare())
