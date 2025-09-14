export default function FakeConsole(width = 400) {
  var _this = this;
  this.consoleContainer = document.body.appendChild(document.createElement("div"));
  this.consoleContainer.style = "position:fixed;z-index:999;right:0;top:0;width:" + width + "px;height:100vh;background:white;box-shadow:-15px 0 20px 0 rgba(0,0,0,0.1);font-family:monospace;font-size:15px";
  
  this.hideConsole = function() {
    this.consoleContainer.style.display = "none";
  };
  
  this.showConsole = function() {
    this.consoleContainer.style.display = "block";
  };
  
  console.log = function() {
    addLine([...arguments].join(", "), "log");
  };
  console.table = function() {
    addLine([...arguments].join(", "), "table");
  };
  console.error = function(msg) {
    addLine([...arguments].join(", "), "error");
  };
  window.onerror = function(e) {
    addLine(e, "error");
  };
  
  function addLine(msg, type) {
    var line = _this.consoleContainer.appendChild(document.createElement("div"));
    line.style = "width:100%;border-bottom:1px solid black;overflow-wrap:break-word;word-wrap:break-word;padding:10px;padding-left:20px;" + (type == "error" ? "color:red" : "");
    
    var d = new Date();
    line.innerHTML = pad(d.getHours(), 2) + ":" + pad(d.getMinutes(), 2) + ":" + pad(d.getSeconds(), 2) + "." + pad(d.getMilliseconds(), 3) + " " + type.toUpperCase() + ": " + msg;
  }
  
  const pad = (num, size) => ('000' + num).substr(-size);
}