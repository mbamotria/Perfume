export type Perfume = {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  notes: { top: string; heart: string; base: string };
  source: string;
};

const aromatologist = 'https://www.thearomatologist.co.za';

export const perfumes: Perfume[] = [
  {
    id: 'hawas-ice', name: 'Rasasi Hawas Ice', price: 879,
    description: 'Icy citrus and frozen apple melt into a bright aquatic heart, then settle into clean woods and amber.',
    image_url: '/hawas-ice-user.png',
    notes: { top: 'Frozen apple, Italian lemon, bergamot, star anise', heart: 'Plum, orange blossom, cardamom', base: 'Amber, musk, crystal moss, driftwood' },
    source: `${aromatologist}/products/rasasi-hawas-ice`,
  },
  {
    id: 'rayhaan-lion', name: 'Rayhaan Lion', price: 649,
    description: 'A warm, confident blend of aromatic freshness, smooth spice and a softly sweet vanilla-amber finish.',
    image_url: 'https://zaoud.it/cdn/shop/files/rayhaan-lion-perfume-bottle-against-white-background.jpg?v=1736938355',
    notes: { top: 'Pear, lavender, mint, bergamot', heart: 'Cinnamon, clary sage, cumin', base: 'Vanilla, amber, patchouli, cedar' },
    source: `${aromatologist}/products/rayhaan-lion`,
  },
  {
    id: 'rayhaan-palawan', name: 'Rayhaan Palawan', price: 699,
    description: 'A sunlit island escape of sparkling citrus, tropical fruit and soft florals over creamy sandalwood.',
    image_url: '/rayhaan-palawan-user.png',
    notes: { top: 'Calamansi, grapefruit, yellow mandarin, pineapple', heart: 'Orange blossom, Pomarose, fig', base: 'Sandalwood, white musk, dry amber' },
    source: `${aromatologist}/products/rayhaan-palawan`,
  },
  {
    id: 'rayhaan-wolf', name: 'Rayhaan Wolf', price: 0,
    description: 'Spiced cardamom and rich toffee settle into a warm amberwood finish.',
    image_url: 'https://dxbperfume.co.uk/cdn/shop/files/Rayhaan_Wolf_Perfume_100ml_EDP_By_Rayhaan.png?v=1778864064&width=2048',
    notes: { top: 'Cardamom', heart: 'Toffee', base: 'Amberwood, amber, musk' },
    source: 'https://rayhaanperfumes.me/products/wolf',
  },
  { id:'club-de-nuit-intense-man', name:'Club de Nuit Intense Man', price:0, description:'Bright citrus and blackcurrant open into smoky birch, rose and a long, polished woody finish.', image_url:'https://bazarmundoarabe.com/cdn/shop/files/Exclusive-Selection-Club-De-Nuit-Intense-Man-Men-Eau-de-Toilette-Spray-3..._1024x1024_4cf21d87-1f0f-43cd-8bb5-25c7a46f9737.webp?v=1758302396', notes:{top:'Lemon, pineapple, bergamot, blackcurrant',heart:'Birch, jasmine, rose',base:'Musk, ambergris, patchouli'}, source:'https://armaf.com/products/club-de-nuit-intense-man' },
  { id:'rayhaan-cedrus-blanc', name:'Rayhaan Cedrus Blanc', price:0, description:'A clean, airy blend of bright bergamot, soft orange blossom and refined cedarwood.', image_url:'https://emiratesoud.co.uk/cdn/shop/files/Rayhaan-Cedrus-Blanc-Perfume-100ml-EDP-by-Rayhaan-195158010.png?v=1785212411', notes:{top:'Bergamot, aldehydes',heart:'Orange blossom',base:'Cedarwood, white musk'}, source:'https://rayhaanperfumesindia.com/products/cedrus-blanc' },
  { id:'rayhaan-aquatica', name:'Rayhaan Aquatica', price:0, description:'A sunlit aquatic fragrance with crisp citrus, creamy coconut and an easy ocean-air feel.', image_url:'/rayhaan-aquatica-user.png', notes:{top:'Lime, bergamot',heart:'Ginger, florals',base:'Coconut, musk'}, source:'https://rayhaanperfumesindia.com/products/rayhaan-aquatica' },
  { id:'9pm-night-out', name:'9PM Night Out', price:0, description:'A bold night-time blend balancing vibrant fruit, smooth suede and rich woods.', image_url:'/9pm-night-out-user.png', notes:{top:'Dragon fruit, bergamot, cognac, lavender, apple',heart:'Cardamom, suede, toffee, cedar',base:'Tonka, Akigalawood, patchouli'}, source:'https://uae.afnan.com/products/9pm-night-out-perfume' },
  { id:'nautica-voyage', name:'Nautica Voyage', price:0, description:'Fresh green apple and cool aquatic notes meet smooth cedar, musk and amber.', image_url:'/nautica-voyage-user.png', notes:{top:'Green apple, green leaves',heart:'Lotus, mimosa',base:'Cedar, musk, amber'}, source:'https://www.nautica.com/products/nautica-voyage-eau-de-toilette' },
  { id:'rave-now-women', name:'Lattafa Rave Now Women', price:0, description:'Juicy red fruits and orange soften into a playful floral heart and creamy vanilla.', image_url:'https://perfumeriamillennio.com/cdn/shop/files/lattafa_rave_now_women.jpg?v=1777137145', notes:{top:'Red fruits, orange',heart:'Marshmallow, jasmine',base:'Vanilla, musk'}, source:'https://lattafa.com/product/rave-now-women/' },
  { id:'irida-extrait', name:'Irida Extrait', price:0, description:'Sweet cherry and lively ginger bloom into jasmine, amber and soft pink pepper.', image_url:'/irida-extrait-user.png', notes:{top:'Cherry, ginger',heart:'Jasmine',base:'Amber, pink pepper, musk'}, source:'https://frenchavenue.com/products/irida' },
];

export const findPerfume = (id: string) => perfumes.find((item) => item.id === id) ?? null;
