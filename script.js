const envelope = document.getElementById("envelope");
let opened = false;

envelope.addEventListener("click", () => {
  opened = !opened;
  envelope.classList.toggle("open", opened);
});
