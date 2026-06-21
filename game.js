let map;
let army = 1;
let territory = 1;
let playerColor = "blue";

let nodes = [];

// شروع بازی
function startGame(){

    playerColor = document.getElementById("countrySelect").value;

    document.getElementById("menu").style.display = "none";
    document.getElementById("game").style.display = "block";

    initMap();
}

// نقشه
function initMap(){

    map = L.map('map').setView([20,0],2);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
        attribution:'OpenStreetMap'
    }).addTo(map);

    // کشورها
    addNode(35,51);
    addNode(39,35);
    addNode(52,10);
    addNode(55,-3);
    addNode(40,-98);
    addNode(30,31);
    addNode(60,90);
    addNode(20,78);

    setInterval(aiLogic, 1100);
    setInterval(growArmy, 2500);
}

// ساخت کشور
function addNode(lat,lng){

    let c = L.circleMarker([lat,lng],{
        radius:10,
        color:"#666",
        fillColor:"#666",
        fillOpacity:0.8
    }).addTo(map);

    c.owner = "neutral";

    c.on("click", ()=>{

        if(c.owner === "player") return;

        let winChance = 0.45 + (army * 0.02);

        if(Math.random() < winChance){

            c.setStyle({
                color: playerColor,
                fillColor: playerColor
            });

            c.owner = "player";

            army += 2;
            territory += 1;

        } else {
            army = Math.max(1, army - 1);
        }

        updateUI();
    });

    nodes.push(c);
}

// AI
function aiLogic(){

    let i = Math.floor(Math.random() * nodes.length);
    let n = nodes[i];

    if(n.owner === "neutral"){

        if(Math.random() > 0.6){
            n.setStyle({color:"red", fillColor:"red"});
            n.owner = "enemy";
        }
    }
}

// رشد ارتش
function growArmy(){
    army += 1;
    updateUI();
}

// UI
function updateUI(){
    document.getElementById("army").innerText = army;
    document.getElementById("territory").innerText = territory;
}