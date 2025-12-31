import PropTypes from 'prop-types'
import styles from './Slider.module.scss'

function SliderView({ slide }) {
  return (
    <div className={styles.slide}>
      <img src={slide.url} alt={slide.title} />
    </div>
  )
}

SliderView.propTypes = {
  slide: PropTypes.shape({
    id: PropTypes.number.isRequired,
    url: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
  }).isRequired,
}

export default SliderView
