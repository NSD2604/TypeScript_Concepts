import React from 'react'
import Festival from './Festival'
import festImage from './deepavali.png';

const App = () => {
  return (
   <>
   <Festival image={{src:festImage,alt:"festival image"}}>
    <h4>Happy Deepawali</h4>
   </Festival>
   </>
  )
}

export default App
