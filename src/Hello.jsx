import React from "react";

export const Hello = () => {
  return (
    <div>
      <h2>Hello User</h2>
      <p>This is easy and clean</p>
      <br />
    </div>
  );
};

//without jsx - just to show differences
export const HelloWithoutJSX = () => {
  return React.createElement(
    "div",
    { id: "container" },
    React.createElement("h2", null, "Hello Without JSX"),
    React.createElement(
      "p",
      null,
      "this is much ",
      React.createElement("strong", { id: "hightlight" }, "to complicated"),
    ),
  );
};
