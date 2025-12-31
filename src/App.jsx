
import React, { Component } from 'react'
import ShowBackground from './components/ShowBackground' 
import Slider from './components/Slider'
import './App.scss'



export default class App extends Component {
  render() {
    return (
  <ShowBackground>
  <div className='sliderWrapper'>
<h1>Slider</h1>
<Slider />

  </div>
      
       </ShowBackground>
    )
  }
}
