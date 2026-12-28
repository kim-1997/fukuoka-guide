"""두 책을 다시 만든다.  실행: python -I tools/build.py"""
import os, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)).replace('\\', '/')
ROOT = os.path.dirname(HERE).replace('\\', '/')
EDGE = r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
def run(*a): subprocess.run([sys.executable, '-I', *a], check=True)
run(HERE + '/book3.py', ROOT, HERE)
run(HERE + '/mag.py', ROOT)
run(HERE + '/render.py')
book = ROOT + '/1안_그림책/후쿠오카_그림책'
subprocess.run([EDGE, '--headless=new', '--disable-gpu', '--no-pdf-header-footer',
    '--print-to-pdf=' + (book + '.pdf').replace('/', '\\'), 'file:///' + book + '.html'], check=True, timeout=180)
