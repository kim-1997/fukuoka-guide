import subprocess, os
E=r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','2안_매거진')).replace(chr(92),'/')
for i in range(1,13):
    subprocess.run([E,'--headless=new','--disable-gpu','--hide-scrollbars','--force-device-scale-factor=2','--window-size=1080,1350',f'--screenshot={R}/{i:02d}.png'.replace('/','\\'),f'file:///{R}/magazine.html#p{i}'],capture_output=True,timeout=90)
0 and open(R+'/_sheet.html','w',encoding='utf-8').write('<meta charset=utf-8><body style="margin:0;background:#444;display:grid;grid-template-columns:repeat(4,1fr);gap:6px">'+''.join(f'<img src="{i:02d}.png" style="width:100%">' for i in range(1,13)))
print(sorted(os.listdir(R)))
