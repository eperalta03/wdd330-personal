const countdown = document.getElementById("countdown");
const button = document.getElementById("startButton");
const stopButton = document.getElementById("stopButton")
let timeLeft = 10;
let timer; 

button.addEventListener("click", () => {
      clearInterval(timer); // por si ya hay uno corriendo
      timeLeft = 10;
      countdown.textContent = timeLeft;

      timer = setInterval(() => {
        if (timeLeft > 0) {
          countdown.textContent = timeLeft;
          timeLeft--;
        } else {
          countdown.textContent = "¡Tiempo terminado!";
          clearInterval(timer);
        }
      }, 1000);
    });

    // Pausar el contador
    stopButton.addEventListener("click", () => {
      clearInterval(timer);
      countdown.textContent = `Pausado`;
    });
