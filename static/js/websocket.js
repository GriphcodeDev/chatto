const username = localStorage.getItem("Username");
const proto = location.protocol === "https:" ? "wss" : "ws";
const url = `${proto}://${location.host}/ws/${encodeURIComponent(username)}`;

const log = document.getElementById("log");

const ws = new WebSocket(url);

ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  const Outgoing = data.username === username;

  const time = new Date(data.timestamp).toLocaleTimeString("sv-SE", {
    hour: "2-digit",
    minute: "2-digit"
  });
 


  console.log(Outgoing)
  const bubble = document.createElement("div");
  bubble.classList.add("message");
  
 console.log("Received:", data);
    console.log("Timestamp:", data.time);
  
  bubble.classList.add(Outgoing ? "outgoing" : "incoming")
  const name = document.createElement("strong");
  name.textContent = `${data.username}:`;

  const message = document.createElement("span");
  message.textContent = data.message;
  const timestamp = document.createElement("span");
  timestamp.classList.add("message-time");
  timestamp.textContent = time;

  


  bubble.append(name, message, timestamp);
      
  log.appendChild(bubble);
  log.scrollTop = log.scrollHeight;
};

document.getElementById("form").onsubmit = (e) => {
  e.preventDefault();
  const box = document.getElementById("box");
  if (box.value) ws.send(box.value);
  box.value = "";
};
