function check(choice, correct, points) {
  const feedback = document.getElementById("q-feedback");
  const successSound = document.getElementById("sound-success");
  const errorSound = document.getElementById("sound-error");

  if (choice === correct) {
    // 1. Efecto de Sonido
    successSound.currentTime = 0; // Reiniciar si se pulsa rápido
    successSound.play();

    // 2. Animación de Confeti
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#6c5ce7", "#00b894", "#fab1a0"],
    });

    // 3. Feedback Visual
    feedback.innerHTML =
      "<h2 style='color:var(--success); animation: pop 0.3s'>✨ ¡Nice! ✨</h2>";

    updateXP(points);

    setTimeout(() => {
      document.getElementById("quiz-modal").style.display = "none";
      feedback.innerText = "";
    }, 1500);
  } else {
    // Efecto de error
    errorSound.currentTime = 0;
    errorSound.play();

    feedback.innerHTML =
      "<span style='color:#ff7675'>❌ ¡almost done! Try again</span>";

    // Pequeña vibración visual al fallar
    const modal = document.querySelector(".modal-content");
    modal.classList.add("shake");
    setTimeout(() => modal.classList.remove("shake"), 400);
  }
}
