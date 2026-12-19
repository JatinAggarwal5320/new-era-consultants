import media from './media.json';
import expanded from './expanded-designs.json';

export type MediaKey = keyof typeof media;
export interface Design {
  id: string; title: string; category: string; image: MediaKey; reference?: string;
  description: string; categoryId: string; collection: string; kind: 'object' | 'room';
}
type InitialDesign = Omit<Design, 'categoryId' | 'collection' | 'kind'>;


const initialDesigns: InitialDesign[] = [
  { id: 'lounge-chair', title: 'Frame lounge chair', category: 'Seating', image: 'chairOak', reference: 'AC 1002', description: 'Open curved arms surround a rounded upholstered seat, with loose cushions at the back.' },
  { id: 'accent-chair', title: 'Rounded accent chair', category: 'Seating', image: 'chairGreen', reference: 'AC 1005', description: 'A wraparound back and rounded seat in textured upholstery, supported by an exposed frame.' },
  { id: 'curved-sofa', title: 'Curved sofa', category: 'Living', image: 'sofa', reference: 'SE 1004', description: 'A low sofa with a curved seat, rounded arms and separate back cushions.' },
  { id: 'upholstered-bed', title: 'Upholstered bed', category: 'Bedroom', image: 'bed', reference: 'BD 1009', description: 'An upholstered bed with a broad headboard, rounded edges and a low platform base.' },
  { id: 'dining-table', title: 'Statement dining table', category: 'Dining', image: 'dining', description: 'A dark tabletop with rounded ends, set on a pair of substantial supports.' },
  { id: 'centre-table', title: 'Layered centre tables', category: 'Living', image: 'centerTable', description: 'Overlapping forms bring dimension to the centre of a seating arrangement.' },
  { id: 'kitchen-design', title: 'Warm contemporary kitchen', category: 'Kitchens', image: 'kitchen', description: 'A kitchen reference that pairs warm cabinetry with lighter surfaces and a connected work area.' },
  { id: 'wardrobe-design', title: 'Fluted wardrobe', category: 'Wardrobes', image: 'wardrobe', description: 'A fitted wardrobe with dark, vertically fluted fronts and contrasting long handles.' },
  { id: 'vanity-design', title: 'Detailed vanity unit', category: 'Vanities', image: 'vanity', description: 'A fitted vanity with a textured front, generous storage and a continuous countertop.' },
  { id: 'door-design', title: 'Panelled interior door', category: 'Doors', image: 'door', description: 'A pale interior door with stepped rectangular mouldings and dark lever hardware.' },
];

const initialMetadata: Record<string, [string, string, 'object' | 'room', string?]> = {
  'lounge-chair': ['accent-chairs', 'living', 'object'],
  'accent-chair': ['accent-chairs', 'living', 'object'],
  'curved-sofa': ['sofas', 'living', 'object'],
  'upholstered-bed': ['beds', 'bedrooms', 'object'],
  'dining-table': ['dining-tables', 'living', 'object', 'DN 1004'],
  'centre-table': ['centre-tables', 'living', 'object', 'CN 1003'],
  'kitchen-design': ['kitchens', 'kitchens', 'room'],
  'wardrobe-design': ['wardrobes', 'wardrobes', 'room'],
  'vanity-design': ['vanities', 'vanities', 'room'],
  'door-design': ['doors', 'doors', 'room'],
};
const originals: Design[] = initialDesigns.map(design => {
  const [categoryId, collection, kind, reference] = initialMetadata[design.id];
  return { ...design, categoryId, collection, kind, reference: reference || design.reference };
});
const references = new Set(originals.map(design => design.reference).filter(Boolean));
const added: Design[] = expanded.filter(design => !references.has(design.reference)).map(design => ({
  ...design, image: design.image as MediaKey, kind: design.kind as 'object' | 'room',
  description: design.kind === 'room'
    ? 'A fitted interior design reference. Enquire about the layout, finishes and dimensions for your space.'
    : 'Explore the form and details in this design reference. Enquire about finishes, dimensions and suitability for your space.',
}));
const buckets = [...new Set(added.map(design => design.categoryId))].map(id => added.filter(design => design.categoryId === id));
const interleaved: Design[] = [];
while (buckets.some(bucket => bucket.length)) for (const bucket of buckets) if (bucket.length) interleaved.push(bucket.shift()!);
export const designs: Design[] = [...originals, ...interleaved];

export const families = [
  { id: 'accent-chairs', title: 'Accent chairs', group: 'Furniture' },
  { id: 'sofas', title: 'Sofas', group: 'Furniture' },
  { id: 'beds', title: 'Beds', group: 'Furniture' },
  { id: 'dining-tables', title: 'Dining tables', group: 'Furniture' },
  { id: 'dining-chairs', title: 'Dining chairs', group: 'Furniture' },
  { id: 'centre-tables', title: 'Centre tables', group: 'Furniture' },
  { id: 'side-tables', title: 'Side tables', group: 'Furniture' },
  { id: 'consoles', title: 'Consoles & credenzas', group: 'Furniture' },
  { id: 'ottomans', title: 'Benches & ottomans', group: 'Furniture' },
  { id: 'poufs-stools', title: 'Poufs & stools', group: 'Furniture' },
  { id: 'end-tables', title: 'End tables', group: 'Furniture' },
  { id: 'kitchens', title: 'Kitchens', group: 'Fitted interiors' },
  { id: 'wardrobes', title: 'Wardrobes', group: 'Fitted interiors' },
  { id: 'vanities', title: 'Vanities & mirrors', group: 'Fitted interiors' },
  { id: 'tv-storage', title: 'TV & storage units', group: 'Fitted interiors' },
  { id: 'doors', title: 'Doors & partitions', group: 'Fitted interiors' },
];
export const collectionHref = (id: string) => `/collections/${id === 'bedrooms' ? 'beds' : id}/`;
export const designHref = (id: string) => `/designs/${id}/`;
export function matchesCategory(design: Design, id: string) {
  return id === 'all' || (id === 'living' ? design.collection === 'living' : design.categoryId === id);
}
export const filters = [
  { id: 'all', title: 'All designs', group: '' },
  { id: 'living', title: 'Living & dining', group: '' },
  ...families,
].map(family => ({ ...family, count: designs.filter(design => matchesCategory(design, family.id)).length }));

export const collections = [
  { id: 'living', title: 'Living & dining', subtitle: 'Sofas, accent chairs, tables and dining.', image: 'livingTwo' as MediaKey, kind: 'room' },
  { id: 'bedrooms', title: 'Bedrooms', subtitle: 'Upholstered beds and bedroom furniture.', image: 'bedroomB' as MediaKey, kind: 'room' },
  { id: 'kitchens', title: 'Kitchens', subtitle: 'Kitchen layouts and cabinetry.', image: 'kitchen' as MediaKey, kind: 'room' },
  { id: 'wardrobes', title: 'Wardrobes', subtitle: 'Fitted storage and wardrobe designs.', image: 'wardrobe' as MediaKey, kind: 'room' },
  { id: 'vanities', title: 'Vanities & mirrors', subtitle: 'Vanity units and bathroom storage.', image: 'vanity' as MediaKey, kind: 'room' },
  { id: 'doors', title: 'Doors & partitions', subtitle: 'Interior doors and architectural details.', image: 'door' as MediaKey, kind: 'room' },
  { id: 'tv-storage', title: 'TV & storage', subtitle: 'Media walls, TV units and fitted storage.', image: 'tv-storage3801' as MediaKey, kind: 'room' },
].map(collection => ({ ...collection, count: designs.filter(design => collection.id === 'bedrooms' ? design.collection === 'bedrooms' : design.collection === collection.id).length }));

const featuredDescriptions: Record<string, string> = {
  'ct-1001': 'A long, slender console top sits above fluted vertical supports.',
  'ot-1005': 'An elongated upholstered bench with rounded ends, slim legs and a cylindrical backrest.',
  'cr-1005': 'Open curved arms, a padded seat and an upholstered backrest on an exposed frame.',
};
for (const design of designs) if (featuredDescriptions[design.id]) design.description = featuredDescriptions[design.id];

export const featuredDesigns = ['lounge-chair', 'accent-chair', 'curved-sofa', 'upholstered-bed', 'ct-1001', 'ot-1005', 'cr-1005', 'centre-table'].map(id => designs.find(design => design.id === id)!);

export const rooms = [
  { id: 'living', label: 'The living room', title: 'The Living Room', image: 'livingTwo' as MediaKey, description: 'Curved seating, teal accents, and warm light. A living space seen from a closer perspective.', video: true, points: [
    { label: 'Seating', x: 67, y: 48, text: 'Curved sofas and accent chairs bring the seating arrangement together.' },
    { label: 'Accent tables', x: 77, y: 68, text: 'Small tables introduce different heights and finishes into the room.' },
    { label: 'Room details', x: 18, y: 34, text: 'The divider, wall treatments and lighting frame the room as a whole.' },
  ] },
  { id: 'bedroom-a', label: 'Bedroom / 01', title: 'Bedroom I — Textured Walls', image: 'bedroomA' as MediaKey, description: 'An upholstered bed and layered wall detail create a quiet, personal setting.', video: false, points: [
    { label: 'The bed', x: 51, y: 61, text: 'An upholstered bed forms the centre of this bedroom setting.' },
    { label: 'Wall detail', x: 54, y: 35, text: 'Pattern, relief and metallic accents give the wall its depth.' },
  ] },
  { id: 'bedroom-b', label: 'Bedroom / 02', title: 'Bedroom II — Upholstered Forms', image: 'bedroomB' as MediaKey, description: 'Rounded upholstery, a patterned wall and concealed lighting bring layers to a bedroom.', video: false, points: [
    { label: 'Upholstery', x: 54, y: 62, text: 'Rounded upholstered sections give the bed a soft, sculptural outline.' },
    { label: 'Lighting', x: 64, y: 24, text: 'Concealed light draws out the layers of the ceiling and wall.' },
  ] },
];
