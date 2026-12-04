// Which digits are allowed in each base
const patterns = {
  2: /^[01]+$/,
  8: /^[0-7]+$/,
  10: /^[0-9]+$/,
  16: /^[0-9a-fA-F]+$/
};

document.getElementById("convert").addEventListener("click", function () {
  const text = document.getElementById("number").value.trim();
  const base = Number(document.getElementById("base").value);
  const error = document.getElementById("error");

  // Check the number is valid in that base (e.g. "102" is not binary)
  if (!patterns[base].test(text)) {
    error.textContent = "That isn't a valid number in this base.";
    return;
  }
  error.textContent = "";

  const value = parseInt(text, base);   // convert text to a number
  document.getElementById("bin").textContent = value.toString(2);
  document.getElementById("oct").textContent = value.toString(8);
  document.getElementById("dec").textContent = value.toString(10);
  document.getElementById("hex").textContent = value.toString(16).toUpperCase();
});ß