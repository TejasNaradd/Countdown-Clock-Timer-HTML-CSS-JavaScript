const endDate = new Date("04 January, 2026 22:00:00").getTime();
const startDate = new Date().getTime();


let x  = setInterval(function updateTimer() {
    const now = new Date().getTime();

    const distanceCovered = now - startDate;
    const distancePending = endDate - now;

    //caculate days, min, hrs, secs
    //1 day = 24 * 60 * 60 * 1000 ms
    const oneDayInMillis = (24 * 60 * 60 * 1000);
    const oneHourInMillis  = (60 * 60 * 1000);
    const oneMinInMIllis = (60*1000);
    const oneSecondInMillis = (1000);

    const days = Math.floor(distancePending / (oneDayInMillis));

    const hrs = Math.floor((distancePending%(oneDayInMillis) / (oneHourInMillis)));

    const mins = Math.floor((distancePending%(oneHourInMillis))/(oneMinInMIllis));

    const secs = Math.floor((distancePending%(oneMinInMIllis))/(oneSecondInMillis));

    //populate in UI
    document.getElementById("days").innerHTML = days;
    document.getElementById("hrs").innerHTML = hrs;
    document.getElementById("mins").innerHTML = mins;
    document.getElementById("secs").innerHTML = secs;

    //calculate width percentage for progress bar 
    const totalDistance = endDate - startDate;

    const percetageDistance  = (distanceCovered/totalDistance)*100;
    console.log("% ",percetageDistance);
    //set width for progress bar 
    document.querySelector(".prog-bar").style.width = percetageDistance + "%";

    if(distancePending < 0 ) {
        clearInterval(x);
        document.querySelector(".countdown").innerHTML = "EXPIRED";
        document.querySelector(".prog-bar").style.width = "100%";
    }
}
, 1000);