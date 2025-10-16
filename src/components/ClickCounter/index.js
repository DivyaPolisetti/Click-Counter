// Write your code here
import {Component} from 'react'

import './index.css'

class ClickCounter extends Component {
  state = {count: 0}

  onIncrement = () => {
    // console.log("Value incremented")
    this.setState(prevState => {
      console.log(`Previous State Value: ${prevState.count}`)
      return {count: prevState.count + 1}
    })
  }

  render() {
    const {count} = this.state
    return (
      <div className="click-counter-container">
        <h1 className="heading">
          The Button has been clicked
          <span className="count"> {count}</span> times
        </h1>
        <p className="para">Click the button to increase the count!</p>
        <div>
          <button className="button" onClick={this.onIncrement} type="button">
            Click Me!
          </button>
        </div>
      </div>
    )
  }
}

export default ClickCounter
