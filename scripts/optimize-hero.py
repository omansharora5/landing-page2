import os
from PIL import Image

path = r"c:\Users\dell\Desktop\code\JUWI 3\new landing page\public\hero-bg.jpg"
out_path = r"c:\Users\dell\Desktop\code\JUWI 3\new landing page\public\hero-bg.webp"

try:
    with Image.open(path) as img:
        # If it's a giant image, resize it keeping aspect ratio so width is max 2560px
        width, height = img.size
        max_w = 2560
        if width > max_w:
            new_h = int((max_w / width) * height)
            img = img.resize((max_w, new_h), Image.Resampling.LANCZOS)
        
        # Convert to RGB (in case of RGBA PNG disguised as jpg)
        if img.mode != 'RGB':
            img = img.convert('RGB')
            
        img.save(out_path, format="webp", quality=85, optimize=True)
        print("Optimized size:", os.path.getsize(out_path))
except Exception as e:
    print("Error:", e)
