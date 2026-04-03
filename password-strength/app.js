let password = document.getElementById("password");
let power = document.getElementById("power-point");
password.oninput = function() {
    let point = 0;
    let value = password.value;
    let widthPower = ["0%" , "20%" , "40%" , "60%", "80%", "100%"];
    let colorPower = [ "#ff0000" , "#ff4800", "#ff5e00", "#ffe600", "#88ff00", "#00ff0d"];

    if(value.length >=7 ) {
        let arrayTest = [/[0-9]/ , /[a-z]/ , /[A-Z]/ , /[^0-9a-zA-Z]/,/[-=,.]/, /[_+{}:"|?><]/];
        arrayTest.forEach((item) => {
            if (item.test(value)) {
                point += 1;
            }
        });
    }
    power.style.width = widthPower[point];
    power.style.backgroundColor = colorPower[point];
}