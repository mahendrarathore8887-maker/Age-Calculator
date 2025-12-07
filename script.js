function calculate(){
    let d1 = document.getElementById("date1").value;
    let d2 = document.getElementById("date2").value;

    if(!d1 || !d2){
        alert("दोनों तारीखें चुनें!");
        return;
    }

    let start = new Date(d1);
    let end   = new Date(d2);

    if(end < start){
        alert("दूसरी तारीख पहली से बड़ी होनी चाहिए!");
        return;
    }

    // Extract Y M D
    let sY = start.getFullYear();
    let sM = start.getMonth() + 1;  // 1-12
    let sD = start.getDate();

    let eY = end.getFullYear();
    let eM = end.getMonth() + 1;
    let eD = end.getDate();

    // Calculate differences
    let years = eY - sY;
    let months = eM - sM;
    let days = eD - sD;

    // Fix days
    if(days < 0){
        months--;
        let prevMonthDays = new Date(eY, eM - 1, 0).getDate();
        days += prevMonthDays;
    }

    // Fix months
    if(months < 0){
        years--;
        months += 12;
    }

    // Total Days
    let totalDays = Math.floor((end - start) / (1000 * 60 * 60 * 24));

    document.getElementById("output").style.display = "block";
    document.getElementById("output").innerHTML = `
        <b>फ़रक:</b><br>
        ✔ ${years} साल<br>
        ✔ ${months} महीने<br>
        ✔ ${days} दिन<br><br>
        <b>कुल दिन:</b> ${totalDays} दिन
    `;
}
