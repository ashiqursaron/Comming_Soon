function getTime() {
    return new Date().getTime();
}

var fourDaysInMilliseconds = 4 * 24 * 60 * 60 * 1000;
var countDownDate = getTime() + fourDaysInMilliseconds;
// var countDownDate = newDate().getTime() +4000;

var x = setInterval(function(){
    var now = new Date().getTime();
    var distance = countDownDate - now;
    var days = Math.floor(distance / (1000* 60*60*24));
    var hours = Math.floor((distance%(1000*60*60*24))/(1000*60*60));
    var minitues = Math.floor((distance%(1000*60*60))/(1000*60));
    var seconds = Math.floor((distance%(1000*60))/1000);
    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minitues").innerHTML = minitues;
    document.getElementById("seconds").innerHTML = seconds;
    if(distance < 0){
        clearInterval(x);
        document.getElementById("days").innerHTML = "00";
        document.getElementById("hours").innerHTML = "00";
        document.getElementById("minitues").innerHTML = "00";
        document.getElementById("seconds").innerHTML = "00";

    }
},1000);