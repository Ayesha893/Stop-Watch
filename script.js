let minutes = 0; // store the minutes create a variable, starting value 0
let seconds = 0;
let milliseconds = 0; // store the milliseconds, 100 milliseconds = 1 second
let timer = null; // store setInterval, null means time is not started

function start() { // create a start function
  if (timer !== null) { // if timer is already run first stop the time 
    clearInterval(timer);
  }

  timer = setInterval(() => { // setInterval start the code every 10 millisecond
    milliseconds++; //Milliseconds are increased by 1 on every interval.

    if (milliseconds === 100) { 
      milliseconds = 0;
      seconds++; // If milliseconds become 100, we set milliseconds to zero and add one to the seconds.
    }

    if (seconds === 60) { 
      seconds = 0;
      minutes++; //If seconds become 60, we set seconds to zero and add one to the minutes.
    }

   document.getElementById("minutes").innerText = String(minutes).padStart(2, '0');
    document.getElementById("seconds").innerText = String(seconds).padStart(2, '0');
    document.getElementById("milliseconds").innerText = String(milliseconds).padStart(2, '0'); //If the number has 1 digit, it adds a 0 at the start (example: 5 becomes 05).If the number already has 2 digits, it stays the same (example: 12 remains 12)

  }, 10); // code runs every 10 milliseconds
}

function stop() {
  clearInterval(timer);
} // stop the timer

function reset() { // reset the timer
  clearInterval(timer); // first stop the timer
  minutes = 0;
  seconds = 0;
  milliseconds = 0; // All the values are reset back to 0.

    document.getElementById("minutes").innerText = "00";
  document.getElementById("seconds").innerText = "00";
  document.getElementById("milliseconds").innerText = "00"; // The display is reset to its default state.
}
