export const gallery = [
  ['munnar', 'Munnar tea plantations', 'Hill stations'],
  ['alleppey', 'Alleppey backwaters', 'Backwaters'],
  ['tirupati', 'Tirupati pilgrimage', 'Pilgrimage'],
  ['ooty', 'Ooty in the Nilgiris', 'Hill stations'],
  ['kodaikanal', 'Kodaikanal landscapes', 'Hill stations'],
  ['sabarimala', 'Sabarimala pilgrimage', 'Pilgrimage'],
  ['temple', 'Tamil Nadu temple architecture', 'Pilgrimage'],
  ['hills', 'Western Ghats scenery', 'Hill stations'],
  ['innova', 'Toyota Innova', 'Vehicles'],
  ['tempo', 'Tempo Traveller', 'Vehicles'],
].map(([image, title, category]) => ({
  image: '/images/' + image + '.webp',
  title,
  category,
}));
