const ICONS = {
  arrowRight: 'arrow-right',
  basket: 'basket-shopping-3',
  bolt: 'bolt-2',
  box: 'box-closed',
  bulb: 'bulb-2',
  cart: 'cart-2',
  certBadge: 'certificate-badge-1',
  cloud: 'cloud-2',
  coffee: 'coffee-cup-2',
  code: 'code-1',
  database: 'database-2',
  dumbbell: 'dumbbell-1',
  globe: 'globe-1',
  instagram: 'instagram',
  keyboard: 'keyboard',
  layers: 'layers-1',
  linkedin: 'linkedin',
  mail: 'envelope-1',
  mapPin: 'map-pin-5',
  menu: 'menu-hamburger-1',
  phone: 'phone',
  plus: 'plus',
  search: 'search-1',
  smartphone: 'laptop-phone',
  sparkle: 'star-fat',
  stopwatch: 'stopwatch',
  storage: 'storage-hdd-2',
  twitter: 'twitter-old',
  users: 'user-multiple-4',
  x: 'xmark',
}

export default function Icon({ name, size, className = '', ...props }) {
  const iconName = ICONS[name]
  if (!iconName) return null
  const style = size ? { fontSize: typeof size === 'number' ? `${size}px` : size } : undefined
  return <i className={`lni lni-${iconName} ${className}`} style={style} {...props} />
}
