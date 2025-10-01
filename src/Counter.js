import React from "react";

// Class Component Not Functional Component
class Counter extends React.Component {
  constructor(props) {
    super(props);

    this.state = { counter: 5 };
    this.handleDecrement = this.handleDecrement.bind(this);
    this.handleIncrement = this.handleIncrement.bind(this);
  }

  handleDecrement() {
    this.setState((curState) => {
      return { counter: curState.counter - 1 };
    });
  }
  handleIncrement() {
    this.setState((curState) => {
      return { counter: curState.counter + 1 };
    });
  }
  render() {
    return (
      <div>
        <button onClick={this.handleDecrement}>-</button>
        <span>{this.state.counter}</span>
        <button onClick={this.handleIncrement}>+</button>
      </div>
    );
  }
}

export default Counter;
