import ContentLoader from 'react-content-loader'
import styles from './Slider.module.scss'

const SliderSkeleton = () => {
  return (
    <div className={styles.slides}>
      <ContentLoader
        width="100%"
        height="100%"
        viewBox="0 0 900 506"
        preserveAspectRatio="xMidYMid meet"
        backgroundColor="#3a4361ff"
        foregroundColor="#232527ff"
      >
        <rect x="0" y="0" rx="12" ry="12" width="900" height="506" />
      </ContentLoader>
    </div>
  )
}

export default SliderSkeleton
