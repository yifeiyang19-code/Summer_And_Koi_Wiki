# Extract a .tmod package (tModLoader 2022+ format). Usage: python extract_tmod.py <file.tmod> <out dir> [prefix filter...]
# .rawimg textures are converted to .png. Other files are written as-is.
import sys, os, struct, zlib
from PIL import Image

def read7(f):
    n = s = 0
    while True:
        b = f.read(1)[0]; n |= (b & 0x7F) << s; s += 7
        if not b & 0x80: return n

def rstr(f): return f.read(read7(f)).decode('utf-8')

def main(path, out, prefixes):
    with open(path, 'rb') as f:
        assert f.read(4) == b'TMOD'
        tml = rstr(f); f.read(20 + 256); f.read(4)
        name, version = rstr(f), rstr(f)
        count = struct.unpack('<i', f.read(4))[0]
        entries = [(rstr(f), *struct.unpack('<ii', f.read(8))) for _ in range(count)]
        written = 0
        for p, length, clen in entries:
            data = f.read(clen)
            if prefixes and not any(p.startswith(x) for x in prefixes): continue
            if clen != length: data = zlib.decompress(data, -15)
            target = os.path.join(out, p)
            os.makedirs(os.path.dirname(target) or '.', exist_ok=True)
            if p.endswith('.rawimg'):
                _, w, h = struct.unpack('<iii', data[:12])
                Image.frombytes('RGBA', (w, h), data[12:12 + w * h * 4]).save(target[:-7] + '.png')
            else:
                open(target, 'wb').write(data)
            written += 1
    print(f'{name} {version} (tModLoader {tml}): {written}/{count} files')
    return version

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2], sys.argv[3:])
