// Password Generator with strength indicator + copy

(function () {
  const lengthRange = document.getElementById("lengthRange");
  const lengthValue = document.getElementById("lengthValue");

  const lowercaseOpt = document.getElementById("lowercaseOpt");
  const uppercaseOpt = document.getElementById("uppercaseOpt");
  const numbersOpt = document.getElementById("numbersOpt");
  const symbolsOpt = document.getElementById("symbolsOpt");

  const output = document.getElementById("passwordOutput");
  const generateBtn = document.getElementById("generateBtn");
  const copyBtn = document.getElementById("copyBtn");
  const copyStatus = document.getElementById("copyStatus");

  const strengthBar = document.getElementById("strengthBar");
  const strengthLabel = document.getElementById("strengthLabel");

  const LOWER = "abcdefghijklmnopqrstuvwxyz";
  const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const NUM = "0123456789";
  const SYMBOLS = "!@#$%^&*()-_=+[]{};:,.<>?/";

  // Update prikaza dužine
  function updateLengthLabel() {
    lengthValue.textContent = lengthRange.value;
  }

  lengthRange.addEventListener("input", updateLengthLabel);
  updateLengthLabel();

  // Glavna funkcija za generisanje
  function generatePassword() {
    const length = Number(lengthRange.value);

    let charset = "";
    let groups = [];

    if (lowercaseOpt.checked) {
      charset += LOWER;
      groups.push(LOWER);
    }
    if (uppercaseOpt.checked) {
      charset += UPPER;
      groups.push(UPPER);
    }
    if (numbersOpt.checked) {
      charset += NUM;
      groups.push(NUM);
    }
    if (symbolsOpt.checked) {
      charset += SYMBOLS;
      groups.push(SYMBOLS);
    }

    if (!charset) {
      output.value = "";
      copyStatus.textContent = "Select at least one character type.";
      updateStrength("", 0);
      return;
    }

    // osiguraj da svaka grupa ima bar jedan karakter
    const passwordChars = [];

    groups.forEach((group) => {
      const ch = group[Math.floor(Math.random() * group.length)];
      passwordChars.push(ch);
    });

    for (let i = passwordChars.length; i < length; i++) {
      const ch = charset[Math.floor(Math.random() * charset.length)];
      passwordChars.push(ch);
    }

    // jednostavno promiješaj (Fisher–Yates)
    for (let i = passwordChars.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [passwordChars[i], passwordChars[j]] = [
        passwordChars[j],
        passwordChars[i],
      ];
    }

    const password = passwordChars.join("");
    output.value = password;
    copyStatus.textContent = "";
    updateStrength(password, groups.length);
  }

  generateBtn.addEventListener("click", generatePassword);

  // Strength logika – vrlo jednostavna heuristika
  function updateStrength(password, variety) {
    const length = password.length;
    let score = 0;

    if (!password) {
      strengthBar.style.width = "0%";
      strengthBar.style.background =
        "linear-gradient(90deg, #f97316, #facc15)";
      strengthLabel.textContent = "None";
      return;
    }

    // bodovi za dužinu
    if (length >= 16) score += 2;
    else if (length >= 12) score += 1;

    // bodovi za raznolikost
    if (variety >= 3) score += 2;
    else if (variety === 2) score += 1;

    let width, label, gradient;

    if (score <= 1) {
      width = "30%";
      label = "Weak";
      gradient = "linear-gradient(90deg, #f43f5e, #f97316)";
    } else if (score === 2 || score === 3) {
      width = "60%";
      label = "Medium";
      gradient = "linear-gradient(90deg, #f97316, #facc15)";
    } else {
      width = "100%";
      label = "Strong";
      gradient = "linear-gradient(90deg, #22c55e, #38bdf8)";
    }

    strengthBar.style.width = width;
    strengthBar.style.background = gradient;
    strengthLabel.textContent = label;
  }

  // Copy u clipboard
  async function copyPassword() {
    const value = output.value;
    if (!value) {
      copyStatus.textContent = "Nothing to copy yet.";
      return;
    }

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        // fallback
        output.select();
        document.execCommand("copy");
      }
      copyStatus.textContent = "Copied to clipboard ✔";
    } catch (err) {
      copyStatus.textContent = "Could not copy password.";
    }

    setTimeout(() => {
      if (copyStatus.textContent.startsWith("Copied")) {
        copyStatus.textContent = "";
      }
    }, 1800);
  }

  copyBtn.addEventListener("click", copyPassword);

  // Enter na inputu = generate
  output.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      generatePassword();
    }
  });

  // inicijalno
  generatePassword();
})();