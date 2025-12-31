import { slides } from '../data/slides'

export const getSlides = () =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve(slides)
    }, 500)
  })
