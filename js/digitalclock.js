// display the current time
function currentTime() {
    let theTime = new Date();

    let hours = theTime.getHours();
    let minutes = theTime.getMinutes();
    let seconds = theTime.getSeconds();

    let theDay = theTime.getDay();
    const daysOfTheWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

    let amPm = 'AM';
    if(hours >= 12) {
        amPm = 'PM';
    }

    if(hours > 12) {
        hours = hours % 12;
    }

    if(hours < 10) {
        hours = "0" + hours;
    }
    if(minutes < 10) {
        minutes = "0" + minutes;
    }
    if(seconds < 10) {
        seconds = "0" + seconds;
    }

    // display in html
    document.getElementById('day').innerHTML = daysOfTheWeek[theDay];
    document.getElementById('hour').innerHTML = hours;
    document.getElementById('min').innerHTML = minutes;
    document.getElementById('sec').innerHTML = seconds;
    document.getElementById('ampm').innerHTML = amPm;

    let evenSeconds = seconds % 2;
    if(evenSeconds === 0){
        document.getElementById('c1').style.color = "red";
        document.getElementById('c2').style.color = "red";
        document.getElementById('hour').style.borderColor = "red";
        document.getElementById('min').style.borderColor = "red";
    }
    else {
        document.getElementById('c1').style.color = "black";
        document.getElementById('c2').style.color = "black";
        document.getElementById('hour').style.borderColor = "gray";
        document.getElementById('min').style.borderColor = "gray";
    }
}

// set an interval for time
setInterval(() => {
    currentTime();
}, 1000);

// copyright year
const d = new Date();
document.getElementById('cyear').innerHTML = d.getFullYear();