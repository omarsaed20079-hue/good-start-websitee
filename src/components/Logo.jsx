import { site } from '../config/site.js'
// Placeholder text logo. To use a real logo, set `logo` in src/config/site.js.
export default function Logo({ light = false }) {
  if (site.logo) return <img className="logo-img" src={site.logo} alt={site.name} height="40" />
  return (
    <span className={'logo' + (light ? ' logo-light' : '')} dir="ltr">
      <span className="logo-mark" aria-hidden="true" />
      <span className="logo-word"><b>GOOD</b> START</span>
    </span>
  )
}
