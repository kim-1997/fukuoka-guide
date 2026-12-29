"""매거진을 다시 만든다.  실행: python -I tools/build.py"""
import os, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)).replace('\\', '/')
ROOT = os.path.dirname(HERE).replace('\\', '/')
def run(*a): subprocess.run([sys.executable, '-I', *a], check=True)
run(HERE + '/mag.py', ROOT)
run(HERE + '/render.py')
