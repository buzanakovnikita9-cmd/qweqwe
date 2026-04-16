function setRole(role){
  localStorage.setItem("role", role);
  window.location.href = "task.html";
}

function getRole(){
  return localStorage.getItem("role");
}

function checkAnswer(correct, inputId){
  let val = document.getElementById(inputId).value.toLowerCase();

  if(val.includes(correct)){
    window.location.href = "final.html";
  } else {
    document.getElementById("msg").innerText = "❌ Неверно, попробуйте снова.";
  }
}