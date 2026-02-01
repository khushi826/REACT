// src/examples/PropsExample.jsx
import React from "react";

function Person(props) {
  return (
    <div>
      <h3 style={{ color: "#101502" }}>Name: {props.name}</h3>
      <p style={{ color: "#150404" }}>Age: {props.age}</p>
    </div>
  );
}

function PropsExample() {
  return <Person name="Khushi" age={19} />;
}

export default PropsExample;