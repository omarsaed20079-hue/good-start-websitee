// ONE place for contact + WhatsApp + logo settings.
export const site = {
  name: 'GOOD START',
  // Logo: set to an imported PNG/SVG to replace the text placeholder, e.g.
  //   import logo from '../assets/logo.svg'   then   logo: logo
  logo: null,
  // Phone numbers shown on the site (local format).
  phones: ['01041649492', '01107945682', '01042313636', '01107945689'],
  // Number that receives form inquiries (international format, digits only, no +).
  // Currently the first listed phone. Change it here to use another one.
  whatsappNumber: '201041649492',
  // Project coordinates for the map.
  coords: { lat: 30.275694, lng: 31.516682 },
}
export const toIntl = (p) => '20' + p.replace(/\D/g, '').replace(/^0/, '')
export const waLink = (number, text = '') =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`
export const mapEmbed = `https://www.google.com/maps?q=${site.coords.lat},${site.coords.lng}&z=16&output=embed`
export const mapLink = `https://www.google.com/maps?q=${site.coords.lat},${site.coords.lng}`
