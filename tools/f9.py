# 2026-12-03 desktop video coordinates: css = (frame - (16,100)) / 1.4872
import sys
K=580/390
def css(fx,fy): return round((fx-16)/K,1), round((fy-100)/K,1)
def frm(cx,cy): return round(16+cx*K), round(100+cy*K)
