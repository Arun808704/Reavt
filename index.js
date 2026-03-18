// const { render } = require("ejs");

const element = React.createElement("h1",{id:"first",className:"main",style:{backgroundColor:"pink",fontSize:"20px"}},"njxnjnxjdxnj");
const element1 = React.createElement("h1",{id:"first",className:"main",style:{backgroundColor:"blue",fontSize:"20px"}},"coder army");
const root = ReactDOM.createRoot(document.getElementById('root'));


const div1 = React.createElement("div",{},[element,element1]);

root.render(div1); 