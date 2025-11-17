let mains = document.querySelector("#main");
let btn = document.querySelector("button");

btn.addEventListener("click", () => {
  let arr = [
    "Heatblast",
    "Four Arms",
    "XLR8",
    "Diamondhead",
    "Wildmutt",
    "Grey Matter",
    "Upgrade",
    "Ripjaws",
    "Stinkfly",
    "Ghostfreak",
  ];

  let scl = Math.random() * 3;
  let rot = Math.random() * 361;
  let randomElem = Math.floor(Math.random() * arr.length);

  let h2 = document.createElement("h2");
  h2.style.position = "absolute";
  h2.style.color = "white";
  h2.style.zIndex = "1";
  h2.style.rotate = rot + "deg";
  h2.style.scale = scl;

  h2.textContent = arr[randomElem];

  h2.style.left = Math.random() * 100 + "%";
  h2.style.top = Math.random() * 100 + "%";

  mains.appendChild(h2);
  console.log(h2);
});
