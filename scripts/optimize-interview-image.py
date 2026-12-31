"""Regenerate hero derivatives with an existing Pillow installation; no build dependency."""
from pathlib import Path
from PIL import Image

source = Path(__file__).resolve().parents[1] / 'public/images/dashboard-previews/ai-interview-panel.png'
with Image.open(source) as image:
    for width in (480, 800, 1200, 1600):
        resized = image.convert('RGB').resize((width, width * 9 // 16), Image.Resampling.LANCZOS)
        destination = source.with_name(f'{source.stem}-{width}.webp')
        resized.save(destination, format='WEBP', lossless=True, method=6)
        print(f'{destination.name}: {destination.stat().st_size:,} bytes')
