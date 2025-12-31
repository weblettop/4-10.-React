import { ChevronLeft, ChevronRight, Maximize, Minimize } from 'lucide-react'
import PropTypes from 'prop-types'
import styles from './Slider.module.scss'

function SliderControls({ onPrev, onNext, onFullscreen, isFullscreen }) {
  return (
    <>
      <div className={styles.arrows}>
        <button className={styles.btn} onClick={onPrev}>
          <ChevronLeft size={50} />
        </button>
        <button className={styles.btn} onClick={onNext}>
          <ChevronRight size={50} />
        </button>
      </div>
      <button className={styles.fullscreen} onClick={onFullscreen}>
        {isFullscreen ? <Minimize size={50} /> : <Maximize size={50} />}
      </button>
    </>
  )
}

SliderControls.propTypes = {
  onPrev: PropTypes.func.isRequired,
  onNext: PropTypes.func.isRequired,
  onFullscreen: PropTypes.func.isRequired,
  isFullscreen: PropTypes.bool.isRequired,
}

export default SliderControls
