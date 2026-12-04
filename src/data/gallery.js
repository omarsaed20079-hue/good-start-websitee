// Add images by dropping files into src/assets/renders named:
//   exterior-XX.jpg | interior-XX.jpg | architectural-XX.jpg
const files = import.meta.glob('../assets/renders/*.jpg', { eager: true, query: '?url', import: 'default' })
export const renders = Object.entries(files)
  .map(([path, src]) => ({ src, cat: path.split('/').pop().split('-')[0], id: path }))
  .sort((a, b) => a.id.localeCompare(b.id))
  .filter((r) => ['exterior', 'interior', 'architectural'].includes(r.cat))

// Floor plans: src/assets/plans/<order>-<key>.jpg (keys are labelled in content.js)
const planFiles = import.meta.glob('../assets/plans/*.jpg', { eager: true, query: '?url', import: 'default' })
export const plans = Object.entries(planFiles)
  .map(([path, src]) => ({ src, key: path.split('/').pop().replace(/^\d+-/, '').replace('.jpg', ''), id: path }))
  .sort((a, b) => a.id.localeCompare(b.id))
