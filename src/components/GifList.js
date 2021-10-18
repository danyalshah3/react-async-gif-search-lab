import React from 'react'
import { render } from 'react-dom'

function GifList(props) {
 let gifsArray = props.gifs.map(gif => <li><img src={gif.images.original.url}/></li>)
 return(
     <ul>
         {gifsArray}
     </ul>
  
  )

    
}

export default GifList;