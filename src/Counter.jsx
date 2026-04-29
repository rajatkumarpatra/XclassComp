import { Component } from 'react'

class Counter extends Component {
  constructor(props) {
    super(props)
    this.state = { count: 0 }
  }

  increment = () => {
    this.setState((prev) => ({ count: prev.count + 1 }))
  }

  decrement = () => {
    this.setState((prev) => ({ count: prev.count - 1 }))
  }

  render() {
    return (
      <div className="counter-app">
        <p className="counter-display">Count: {this.state.count}</p>
        <div className="counter-actions">
          <button type="button" onClick={this.increment}>Increment</button>
          <button type="button" onClick={this.decrement}>Decrement</button>
        </div>
      </div>
    )
  }
}

export default Counter
