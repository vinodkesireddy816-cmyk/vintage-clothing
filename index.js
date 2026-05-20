
/* DARK MODE */

const darkBtn = document.getElementById("darkModeBtn");

darkBtn.onclick = () => {

  document.body.classList.toggle("dark-mode");

  if(document.body.classList.contains("dark-mode")){
    darkBtn.innerHTML = "☀️";
  }else{
    darkBtn.innerHTML = "🌙";
  }

};


/* RTL MODE */

const rtlBtn = document.getElementById("rtlBtn");

rtlBtn.onclick = () => {

  document.body.classList.toggle("rtl-mode");

};

