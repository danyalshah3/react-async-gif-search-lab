import React, {Component} from 'react'
import GifList from './components/GifList'
import GifSearch from '../components/GifSearch'


export default class GifListContainer extends Component {

state = {
gifs: []
}

componentDidUpdate() {
 this.getApi()
}

getApi = (s) => {
    fetch("https://api.giphy.com/v1/gifs/search?q=YOUR QUERY HERE&api_key=dc6zaTOxFJmzC&rating=g")
    .then(res => res.json())
    .then(data => this.setState({gifs: data.data}))
    console.log(data)
}

submitHandler = (searchTerm) => {
this.getApi(searchTerm)
}

render(){
  return (
    <React.Fragment>
    <GifSearch submitHandler={this.submitHandler} />
    <GifList gifs={this.state.gifs} />
</React.Fragment>

  )
}



}