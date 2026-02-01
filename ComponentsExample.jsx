// src/examples/ComponentsExample.jsx
import React from "react";

function Welcome(props) {
  return <h2 style={{ color: "#231f1f" }}>Hello, {props.name}</h2>;
}

function ComponentsExample() {
  return (
    <div>
      <Welcome name="Khushi" />
    </div>
  );
}

export default ComponentsExample;