import React, { Component, createRef } from 'react'
import { Snowflake } from 'lucide-react'
import PropTypes from 'prop-types'
import styles from './ShowBackground.module.scss'




export default class ShowBackground extends Component {
snowflakes = Array.from({length: 30}).map((_, i) => ( {
  id: i,
  left: Math.random() * 100,
  size: 12 + Math.random() * 16,
  duration: 8 + Math.random() * 10,
  delay: Math.random() * -10,
}))


  render() {
    return (
      <div className={styles.wrapper}>
<div className={styles.snowContainer}>
{this.snowflakes.map((flake) => (
  <span 
   key={flake.id}
   className={styles.snowflake}
   style={{
    left: `${flake.left}%`,
    fontSize: `${flake.size}px`,
    animationDuration: `${flake.duration}s`,
    animationDelay: `${flake.delay}s`
   }}
   
  >
    <Snowflake />
    </span>
))}
</div>
{this.props.children}
      </div>
    )
  }
}

ShowBackground.propTypes = {
  children: PropTypes.node.isRequired,
}

