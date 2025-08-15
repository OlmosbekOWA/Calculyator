let body = document.body;
let bord = document.querySelectorAll(".bord");
let nums = document.querySelectorAll(".nums");
let math = document.querySelectorAll(".math");
let input = document.querySelector(".inputs");
let equality = document.querySelector(".equality");
let reset = document.querySelector(".reset");
let del = document.querySelector(".del");
let zero = document.querySelector(".zero");
let zet = document.querySelector(".zet");

bord.forEach((item, index) => {
  item.addEventListener("click", () => {
    bord.className = "";
    if (index == 0) {
      body.className = "bodyGrey";
      bord[0].className = "divayder bord";
      bord[1].className = "div bord";
      bord[2].className = "div bord";
    } else if (index == 1) {
      body.className = "bodyWhite";
      bord[1].className = "divayder bord";
      bord[0].className = "div bord";
      bord[2].className = "div bord";
    } else {
      body.className = "bodyWint";
      bord[2].className = "divayder bord";
      bord[0].className = "div bord";
      bord[1].className = "div bord";
    }
  });
});




let number1 = "";
let number2 = "";
let str = true;
let mtr = true;
let operation = nums.forEach((item, index) => {
  item.addEventListener("click", () => {
    if (number1 == "0") {
      number1 = item.innerHTML;
      input.innerText = number1;
    } else {
      if (str) {
        number1 = number1 + item.innerHTML;
        input.innerText = number1;
      } else {
        number1 = number1 + item.innerHTML;
        input.innerText = number1;
      }
    }
  });
});

math.forEach((item, index) => {
  item.addEventListener("click", () => {

    
      number2 = input.innerHTML;
      number1 = "";
      input.innerHTML = item.innerHTML;
      str = false;
      operation = item.innerHTML;
      mtr = false
    
      

    
  });
});
equality.addEventListener("click", () => {
  if (!str) {
    nbf = addOperation(operation) + "";

    if (nbf == "0") {
      input.innerHTML = nbf;
    } else {
      input.innerHTML = nbf;
    }
    str = true;
    number1 = "";
  } else {
  }
});

function addOperation(aser) {
  if (aser == "+") {
    return Number(number1) + Number(number2);
  } else if (aser == "-") {
    return Number(number2) - Number(number1);
  } else if (aser == "x") {
    return Number(number2) * Number(number1);
  } else if (aser == "/") {
    return Number(number2) / Number(number1);
  }
}

reset.addEventListener("click", () => {
  number1 = "";
  number2 = "";
  input.innerHTML = "0";
});
del.addEventListener("click", () => {
  if (input.innerHTML.length > 1 && input.innerHTML !== "NaN") {
    let dkkk = input.innerHTML;
    input.innerHTML = dkkk.slice(0, -1);
    number1 = number1.slice(0, -1);
  } else {
    input.innerHTML = "0";
    number1 = "";
  }
});
zero.addEventListener("click", () => {
  if (!number1.startsWith("0")) {
    number1 = number1 + zero.innerHTML;
    input.innerText = number1;
  } else {
    number1 = "0";
    input.innerText = number1;
  }
});
zet.addEventListener("click", () => {
  if (number1 == "") {
    number1 = "0.";
    input.innerText = "0.";
  } else if (number1.includes(".")) {
    number1 = number1;
    input.innerText = number1;
  } else {
    number1 = number1 + zet.innerHTML;
    input.innerText = number1;
  }
});


"243423+42534*21312"
