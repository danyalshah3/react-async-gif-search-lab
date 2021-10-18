
import React from react

export default class GifSearch extends Component {

 state ={ 
     searchTerm: ""
 }

 changeHandler = (e) => {
    this.setState({ searchTerm: e.target.value })
}

submitHandler = (e) => {
    e.prevent.Default;
this.props.submitHandler(this.state.searchTerm)
this.setState({searchTerm: ""})
}

 render() {
    return (

        <form onSubmit={this.submitHandler}>
            <input type="text" placeholder="search" value={this.state.searchTerm} onChange={this.changeHandler} />
            <input type="submit" value="search" />
        </form>
    )
}


}


