import React from 'react'
import { useSelector } from 'react-redux'

function Home() {
      const theme = useSelector(state=>state.theme)
      console.log(theme)
  return (
    <div>
      <p>I am home {theme}</p>
    </div>
  )
}
export default Home
