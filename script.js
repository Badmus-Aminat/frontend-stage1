const currentTime = document.getElementById("currentTime");

function updateTime() {
  const now = new Date();
  currentTime.textContent = "🕒 " + now.toLocaleString("en-GB", {
    dateStyle: "medium",
    timeStyle: "medium",
  });
}

updateTime(); // show immediately
setInterval(updateTime, 1000); // update every second
