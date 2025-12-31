import React, { Component, createRef } from 'react'
import { getSlides } from '../../api'
import { DEFAULT_DELAY } from '../../constants/slider.constants'

import SliderView from './SliderView'
import SliderControls from './SliderControls'
import SliderSkeleton from './SliderSkeleton'
import toggleFullscreen from '../../utils/fullscreen'
import styles from './Slider.module.scss'
import PropTypes from 'prop-types'

export default class Slider extends Component {
  state = {
    slides: [],
    currentIndex: 0,
    isLoading: true,
    isFullscreen: false,
    error: null
  }

  sliderRef = createRef();
  timer = null;
  
  async componentDidMount() {
    try {
      const data = await getSlides();
      this.setState({ slides: data, isLoading: false }); 
      this.startAutoPlay();
    } catch {
      this.setState({ error: 'Not loading...', isLoading: false })
    }
  }

  componentWillUnmount() {
    clearInterval(this.timer)
  }

  startAutoPlay = () => {
    this.timer = setInterval(() => {
      this.next(); 
    }, DEFAULT_DELAY);
  }

  next = () => {
    this.setState(({ currentIndex, slides }) => ({
      currentIndex: currentIndex + 1 >= slides.length ? 0 : currentIndex + 1,
    }))
  }

  prev = () => {
    this.setState(({ currentIndex, slides }) => ({
      currentIndex: currentIndex - 1 < 0 ? slides.length - 1 : currentIndex - 1,
    }))
  }

  handleFullscreen = () => {
    toggleFullscreen(this.sliderRef.current);
    this.setState((prev) => ({ isFullscreen: !prev.isFullscreen }))
  }

  render() {
    const { slides, currentIndex, isLoading, error, isFullscreen } = this.state;

    if (isLoading) return <SliderSkeleton />
    if (error) return <p className={styles.error}>{error}</p>
    
    return (
      <div ref={this.sliderRef} className={styles.slides}>
        <SliderView slide={slides[currentIndex]} />
        <SliderControls
          onPrev={this.prev}
          onNext={this.next}
          onFullscreen={this.handleFullscreen} 
          isFullscreen={isFullscreen}
        />
      </div>
    )
  }
}