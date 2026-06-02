import urllib.request
import sys
url = 'https://silver-conkies-4ecc00.netlify.app/bonbon.jpeg'
out = 'public/bonbon.jpeg'
try:
    urllib.request.urlretrieve(url, out)
    print('DOWNLOADED', out)
except Exception as e:
    print('ERROR', e)
    sys.exit(1)
