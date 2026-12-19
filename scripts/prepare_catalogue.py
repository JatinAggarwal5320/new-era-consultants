"""Prepare reviewed catalogue images. Requires pypdf and Pillow; not a runtime step.

Usage: python scripts/prepare_catalogue.py --furniture /path/OAK.pdf --interiors /path/JAROI.pdf
The original PDFs remain outside the web build. Object placement, source page,
and printed reference are recorded for every imported furniture design.
"""
from pathlib import Path
from collections import Counter, defaultdict
from pypdf import PdfReader
from pypdf.generic import ContentStream
from PIL import Image, ImageDraw
import argparse, hashlib, json, re

ROOT = Path(__file__).resolve().parents[1]
REVIEW = ROOT / 'tmp/pdfs/catalogue-expansion'
FAMILIES = {
    'BD': ('beds', 'Beds', 'Bed', 'bedrooms', [5, 6]),
    'SE': ('sofas', 'Sofas', 'Sofa', 'living', [17, 18]),
    'AC': ('accent-chairs', 'Accent chairs', 'Accent chair', 'living', [39, 40]),
    'DN': ('dining-tables', 'Dining tables', 'Dining table', 'living', [51]),
    'CR': ('dining-chairs', 'Dining chairs', 'Dining chair', 'living', [97]),
    'CN': ('centre-tables', 'Centre tables', 'Centre table', 'living', [73]),
    'SD': ('side-tables', 'Side tables', 'Side table', 'living', [29]),
    'CT': ('consoles', 'Consoles & credenzas', 'Console', 'living', [61]),
    'OT': ('ottomans', 'Ottomans', 'Ottoman', 'living', [85]),
    'PO': ('poufs-stools', 'Poufs & stools', 'Pouf / stool', 'living', [107]),
    'ED': ('end-tables', 'End tables', 'End table', 'living', [114]),
}
# Each interior image was reviewed independently of the catalogue's page branding.
INTERIORS = {
    14: ('kitchens', [1]), 16: ('kitchens', [1, 2]), 18: ('kitchens', [1]), 19: ('kitchens', [1, 2]),
    22: ('wardrobes', [2, 3]), 25: ('wardrobes', [1, 2, 3, 4]), 26: ('wardrobes', [2, 3, 4]),
    27: ('wardrobes', [1, 2]), 30: ('wardrobes', [1, 2]),
    33: ('vanities', [1, 2]), 34: ('vanities', [1, 2]), 36: ('vanities', [1, 3, 4]),
    37: ('tv-storage', [3, 4]), 38: ('tv-storage', [1, 3]),
    42: ('doors', [1, 2]), 43: ('doors', [1, 2]), 45: ('doors', [1, 2]),
}
INTERIOR_NAMES = {'kitchens': ('Kitchens', 'Kitchen'), 'wardrobes': ('Wardrobes', 'Wardrobe'),
                  'vanities': ('Vanities & mirrors', 'Vanity'), 'tv-storage': ('TV & storage units', 'TV unit'),
                  'doors': ('Doors & partitions', 'Door')}
COMMON_IMAGES = {'/Im25', '/Im1', '/Im2', '/Im4', '/Im53'}
EXCLUDED_REFERENCES = {'AC 1017', 'DN 1007', 'CN 1001', 'CN 1002', 'CN 1005', 'CT 1003', 'SE 1008', 'SD 1001'}


def multiply(a, b):
    return [a[0]*b[0]+a[1]*b[2], a[0]*b[1]+a[1]*b[3], a[2]*b[0]+a[3]*b[2],
            a[2]*b[1]+a[3]*b[3], a[4]*b[0]+a[5]*b[2]+b[4], a[4]*b[1]+a[5]*b[3]+b[5]]


def image_placements(page, reader):
    objects = page['/Resources']['/XObject']
    matrix, stack, found = [1, 0, 0, 1, 0, 0], [], []
    for args, operation in ContentStream(page.get_contents(), reader).operations:
        if operation == b'q': stack.append(matrix[:])
        elif operation == b'Q': matrix = stack.pop()
        elif operation == b'cm': matrix = multiply([float(v) for v in args], matrix)
        elif operation == b'Do' and args[0] in objects:
            name = str(args[0])
            if objects[name].get_object().get('/Subtype') == '/Image' and name not in COMMON_IMAGES:
                found.append({'name': name[1:], 'x': matrix[4]+matrix[0]/2, 'y': matrix[5]+matrix[3]/2})
    return found


def flatten(image):
    image = image.convert('RGBA')
    background = Image.new('RGBA', image.size, 'white')
    background.alpha_composite(image)
    return background.convert('RGB')


def prepare_asset(image, key, source, media):
    image = flatten(image)
    digest = hashlib.sha256(image.tobytes()).hexdigest()[:8]
    width = min(image.width, 1200)
    variants = []
    for size in sorted(set([min(480, width), min(900, width), width])):
        output = image.copy()
        output.thumbnail((size, round(image.height*size/image.width)), Image.Resampling.LANCZOS)
        filename = f'{key}-{digest}-{output.width}.webp'
        output.save(ROOT/'public/media'/filename, 'WEBP', quality=86, method=6)
        variants.append((f'/media/{filename}', output.width))
    media[key] = {'src': variants[-1][0], 'srcset': ', '.join(f'{url} {w}w' for url,w in variants),
                  'width': image.width, 'height': image.height, 'provenance': source}
    return digest, image


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--furniture', required=True)
    parser.add_argument('--interiors', required=True)
    args = parser.parse_args()
    REVIEW.mkdir(parents=True, exist_ok=True)
    media = json.loads((ROOT/'src/data/media.json').read_text())
    designs, thumbnails, hashes = [], [], set()
    furniture = PdfReader(args.furniture)
    for prefix, (category_id, category, title, collection, pages) in FAMILIES.items():
        for page_number in pages:
            page = furniture.pages[page_number-1]
            labels = []
            def visitor(text, cm, tm, font, size):
                match = re.fullmatch(rf'\s*({prefix})\s*(\d{{4}})\s*', text)
                if match: labels.append({'reference': f'{match[1]} {match[2]}', 'x': cm[4], 'y': cm[5]})
            page.extract_text(visitor_text=visitor)
            placements = image_placements(page, furniture)
            assert len(placements) == len(labels) == 9, (page_number, len(placements), len(labels))
            images = {image.name.rsplit('.',1)[0]: image for image in page.images}
            for column in range(3):
                # Match rows within each column; some original images extend outside their visible cell.
                column_images = sorted([im for im in placements if min(2,int(im['x']/ (1024/3)))==column], key=lambda im:-im['y'])
                column_labels = sorted([label for label in labels if min(2,int(label['x']/ (1024/3)))==column], key=lambda label:-label['y'])
                assert len(column_images) == len(column_labels) == 3
                for placement, label in zip(column_images, column_labels):
                    reference = label['reference']; key = reference.replace(' ','').lower()
                    if reference in EXCLUDED_REFERENCES: continue
                    source = f'OAK.pdf page {page_number}, {reference}, embedded image {placement["name"]}'
                    digest, image = prepare_asset(images[placement['name']].image, key, source, media)
                    if digest in hashes: continue
                    hashes.add(digest)
                    designs.append({'id':reference.replace(' ','-').lower(), 'title':f'{title} {reference.split()[1]}',
                                    'category':category,'categoryId':category_id,'collection':collection,'image':key,
                                    'reference':reference,'kind':'object','source':{'file':'OAK.pdf','page':page_number,'image':placement['name']}})
                    thumbnails.append((image,reference,f'p{page_number} {placement["name"]}'))
    interiors = PdfReader(args.interiors)
    numbers = defaultdict(int)
    for page_number,(category_id,indices) in INTERIORS.items():
        page = interiors.pages[page_number-1]
        for index in indices:
            original = page.images[index]
            numbers[category_id] += 1
            category,title = INTERIOR_NAMES[category_id]
            key = f'{category_id}{page_number:02}{index:02}'
            digest,image = prepare_asset(original.image,key,f'JAROI.pdf page {page_number}, embedded image {original.name}',media)
            if digest in hashes: continue
            hashes.add(digest)
            # This is a local design identity, not an invented manufacturer model number.
            designs.append({'id':key,'title':f'{title} study {numbers[category_id]:02}', 'category':category,
                            'categoryId':category_id,'collection':category_id,'image':key,'kind':'room',
                            'source':{'file':'JAROI.pdf','page':page_number,'image':original.name}})
            thumbnails.append((image,f'{title} {numbers[category_id]:02}',f'p{page_number} {original.name}'))
    (ROOT/'src/data/expanded-designs.json').write_text(json.dumps(designs,indent=2)+'\n')
    (ROOT/'src/data/media.json').write_text(json.dumps(media,indent=2)+'\n')
    for start in range(0,len(thumbnails),36):
        batch=thumbnails[start:start+36]
        sheet=Image.new('RGB',(1080,((len(batch)+5)//6)*205),'#e7e2d7');draw=ImageDraw.Draw(sheet)
        for index,(original,title,source) in enumerate(batch):
            image=original.copy();image.thumbnail((170,158));x=(index%6)*180;y=(index//6)*205
            sheet.paste(image,(x+(180-image.width)//2,y+4));draw.text((x+7,y+166),title,fill='black');draw.text((x+7,y+183),source,fill='#666666')
        sheet.save(REVIEW/f'import-review-{start//36+1}.jpg',quality=90)
    print(json.dumps({'imported':len(designs),'families':dict(Counter(d['category'] for d in designs)),'review_sheets':len(list(REVIEW.glob('import-review-*')))}))

if __name__ == '__main__':
    main()
