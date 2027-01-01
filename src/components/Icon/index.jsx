import './index.scss'

const iconModules = import.meta.glob('../../assets/icons/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
})

const iconMap = Object.keys(iconModules).reduce((map, path) => {
  const name = path.match(/([^/]+)\.svg$/)?.[1]
  if (name) {
    map[name] = iconModules[path]
  }
  return map
}, {})

const Icon = ({ type, className = '' }) => {
  const src = iconMap[type]
  if (!src) {
    return null
  }
  return <img className={`icon ${className}`.trim()} src={src} alt={type} />
}

export default Icon
