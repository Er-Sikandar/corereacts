


class ParentComponent {
  render() {
    return "Hello from Parent";
  }
}

class ChildComponent extends ParentComponent {
  render() {
    return (
      super.render() + "\nHello from Child"
    );
  }
}

const child = new ChildComponent();

console.log(child.render());
