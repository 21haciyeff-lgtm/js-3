let text = prompt("Metni daxil edin");
let i = 0
let sec = false;
while (i < text.length) {
  if (text[i] >= '0' && text[i] <= '9') {
    sec = true;
    break;
  }
  i++;
}

if (sec) {
  console.log(" Metnde reqem var.");
} else {
  console.log("Metnde reqem yoxdur.");
}
