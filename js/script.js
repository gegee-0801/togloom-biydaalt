// EASY - 40 лого
const easy = [
    "adidas", "After Effects", "amazon", "android", "apple",
    "appleMusic", "bts", "chatGPT", "chrome", "claude",
    "css", "disney", "excel", "facebook", "github",
    "Golden State", "google", "html", "Illustrator", "JavaScript",
    "kfc", "mandakh", "messenger", "meta", "nba",
    "nike", "pepsi", "photoshop", "pinterest", "playstation",
    "playStore", "powerPoint", "safari", "snapChat", "telegram",
    "threads", "tiktok", "viber", "windows", "youtube"
];

// MEDIUM - 35 лого
const medium = [
    "alienware", "audi", "baskinRobbins", "beats", "champion",
    "chanel", "converse", "domino", "fendi", "gobi",
    "gucci", "lacoste", "lakers", "lexus", "lg",
    "louisVuitton", "mcDonald's", "mega", "mercedesBenz", "mitsubishi",
    "monster", "newBalance", "olympic", "puma", "redbull",
    "reebok", "rolex", "shell", "spotify", "starbucks",
    "tacoBell", "tesla", "underArmour", "unity", "versace"
];

// HARD - 25 лого
const hard = [
    "autoCAD", "blender", "bootstrap", "canva", "corsair",
    "eMongolia", "haanBank", "hyperX", "Indesign", "java",
    "kappa", "loewe", "motorola", "omega", "oneDrive",
    "PremierePro", "python", "qantas", "swarovski", "swift",
    "teams", "turboVpn", "ubCard", "vsCode", "wwf"
]; 

// Тогтмол утгууд
const maxTime = 60; // нэг үеийн хугацаа
const logoCount = 5; //нэг үед гарах логоны тоо

// Хувьсагчид
let level = 1;
let songolt = []; // сонгогдсон 5 логогоо оруулна
let time = maxTime; // үлдсэн хугацаа
let timer; // хугацаа тоолно, 
           // Одоохондоо хугацаа тоолж эхлээгүй учраас анхны утга өгөөгүй.
let passCount; // үе давахад шаардлагатай зөв хариултын тоо
let totalCorrect = 0;   // Бүх үеийн нийт зөв хариулт
let endDelay;           // Төгсгөлийн дэлгэц гаргах хүлээлт
let endTimer;           // Текст бичигдэх хугацаа

// Үе шатны мэдээлэл
const levels = { //массив биш, Object буюу объект
    1: "EASY", //Object нь түлхүүр (key), утга (value) гэсэн бүтэцтэй 
    2: "MEDIUM", // for...in давталтыг ашиглахын тулд үүсгэсэн
    3: "HARD"
};

// Том жижиг үсэг, хоосон зайг зохицуулах
function normalize(text) {
    return text.toLowerCase().replace(/[\s'-]/g, "");
} //normalize() нь хэрэглэгчийн оруулсан хариултыг жижиг үсэгт шилжүүлж, хоосон зай, хашилт,
  // зураасыг арилган зөв хариулттай харьцуулахад бэлтгэдэг функц юм.

// ҮЕ ЭХЛҮҮЛЭХ FUNCTION
function startLevel() {

    let logos;
    let folder;

    // Хүлээгдэж буй төгсгөлийн дэлгэцийг цуцлах
    clearTimeout(endDelay);

    // Аль түвшинд тоглож байгааг шалгах
    if (level == 1) {
        logos = easy;
        folder = "easy";
        passCount = 4;
    }
    else if (level == 2) {
        logos = medium;
        folder = "medium";
        passCount = 3;
    }
    else if (level == 3) {
        logos = hard;
        folder = "hard";
        passCount = 3;
    }

    // FOR...IN ашиглан үеийн гарчиг харуулах
    for (let key in levels) {
        if (key == level) {
            document.getElementById("level").innerHTML =
                "LEVEL " + key + " - " + levels[key];
        }
    }

    // Үе давах нөхцөлийг харуулах
    document.getElementById("rule").innerHTML =
        "Дараагийн үеийг нээхийн тулд хамгийн багадаа " +
        passCount + " лого зөв таана уу.";

    // Өмнөх үеийн мэдээллийг арилгах
    songolt = [];
    document.getElementById("logos").innerHTML = "";
    document.getElementById("result").innerHTML = "";
    document.getElementById("next").style.display = "none"; //Next Level товчийг нууна
    document.getElementById("restart").style.display = "none"; //Эхнээс эхлэх товчийг нууна
    document.getElementById("check").disabled = false;//Шалгах товчийг дахин ажилладаг болгоно

    // WHILE ашиглан давхардахгүй 5 лого сонгох
    while (songolt.length < logoCount) {
        let r = Math.floor(Math.random() * logos.length);
        if (songolt.indexOf(logos[r]) == -1) {
            songolt.push(logos[r]);
        }
    }//5 лого гарах хүртэл давтан, -1 массивт давтагдаагүй бол нэмнэ

    // FOR...OF ашиглан зураг, input үүсгэх
    let i = 0;

    for (let logo of songolt) {

        document.getElementById("logos").innerHTML +=
            '<div class="logo">' + 
            '<img src="images/' + folder + '/' + logo + '.png">' + 
            '<input type="text" id="answer' + i + '"' +
            ' placeholder="Нэр бичих"' +
            ' oninput="changeAnswer(this)"' +
            ' onkeydown="enterCheck(event)">' +
            '<p class="correctAnswer" id="correct' + i + '"></p>' +
            '</div>';

        i++;
    }

    // Сүүлийн үеийн товчны нэр
    if (level == 3) {
        document.getElementById("next").innerHTML = "Finish";
    }
    else {
        document.getElementById("next").innerHTML = "Next Level →";
    }

    // 60 секунд эхлүүлэх
    startTimer();
}

// ХАРИУЛТ ШАЛГАХ FUNCTION
function shalgah() {

    // Давхар шалгахаас хамгаалах
    if (document.getElementById("check").disabled == true) {
        return;
    }

    let correct = 0;

    // Хугацаа зогсоох
    clearInterval(timer);

    // FOR ашиглан 5 хариултыг шалгах
    for (let i = 0; i < songolt.length; i++) {

        let answer = document.getElementById("answer" + i);
        let correctText = document.getElementById("correct" + i);
        let rightAnswer = correctNames[songolt[i]] || songolt[i];

        // Зөв хариулсан бол
        if (normalize(answer.value) == normalize(rightAnswer) ||
            normalize(answer.value) == normalize(songolt[i])) {

            answer.style.border = "2px solid green";
            correctText.innerHTML = "✓ Зөв";
            correctText.style.color = "lightgreen";
            correct++;
        }

        // Буруу хариулсан бол
        else {
            answer.style.border = "2px solid red";
            correctText.innerHTML = "Зөв: " + rightAnswer;
            correctText.style.color = "yellow";
        }
    }

    // Нийт зөв хариултад нэмэх
    totalCorrect += correct;

    // FOREACH ашиглан input-уудыг идэвхгүй болгох
    const inputs = document.querySelectorAll(".logo input");

    inputs.forEach(function(input) {
        input.disabled = true;
    });

    // Шалгах товчийг идэвхгүй болгох
    document.getElementById("check").disabled = true;

    // Үр дүн харуулах
    document.getElementById("result").innerHTML =
        correct + "/" + logoCount + " зөв хариулсан";

    // Үе давах нөхцөл
    if (correct >= passCount) {

        document.getElementById("next").style.display = "inline-block";
        document.getElementById("restart").style.display = "none";
        document.getElementById("result").style.color = "lightgreen";

        // Сүүлийн үеийг давсан бол
        if (level == 3) {

            document.getElementById("result").innerHTML +=
                "<br>Баяр хүргэе! Та бүх үеийг амжилттай давлаа!";

            // 1.5 секундийн дараа ялалтын дэлгэц
            endDelay = setTimeout(function() {
                showEnding("win",
                    "Баяр хүргэе! Та бүх үеийг давлаа!",
                    "Нийт " + (logoCount * 3) + " логоноос " +
                    totalCorrect + "-ийг зөв таалаа");
            }, 1500);
        }
        else {
            document.getElementById("result").innerHTML +=
                "<br>Та энэ үеийг амжилттай давлаа!";
        }
    }

    // Үе даваагүй бол
    else {

        document.getElementById("next").style.display = "none";
        document.getElementById("restart").style.display = "inline-block";
        document.getElementById("result").style.color = "salmon";

        if (level == 3) {
            document.getElementById("result").innerHTML +=
                "<br>Та сүүлийн үеийг давж чадсангүй. Дахин эхлүүлнэ үү!😈";
        }
        else {
            document.getElementById("result").innerHTML +=
                "<br>Та энэ үеийг давж чадсангүй." +
                "<br>Хамгийн багадаа " + passCount +
                " зөв хариулах шаардлагатай.";
        }

        // 1.5 секундийн дараа хожигдлын дэлгэц
        endDelay = setTimeout(function() {
            showEnding("lose",
                "Та хожигдлоо! Дахин эхлэхээс өөр арга байхгүй шүү... Муахахаха!",
                "Та " + correct + "/" + logoCount + " л зөв хариуллаа. Дахин оролдох уу, эсвэл айж байна уу? 😏");
        }, 1500);
    }
}

// ДАРААГИЙН ҮЕ РҮҮ ШИЛЖИХ FUNCTION
function nextLevel() {

    if (document.getElementById("next").style.display == "none") {
        return;
    }

    if (level < 3) {
        level++;
        startLevel();
    }
    else {
        document.getElementById("result").innerHTML =
            "Баяр хүргэе! Та Logo Quiz тоглоомыг амжилттай дуусгалаа!";
        document.getElementById("next").style.display = "none";
        document.getElementById("restart").style.display = "inline-block";
    }
}

// ЭХНЭЭС ЭХЛЭХ FUNCTION
function restartGame() {
    clearInterval(timer);
    level = 1;
    totalCorrect = 0;
    startLevel();
}

// 60 СЕКУНД ТООЛОХ FUNCTION
function startTimer() {

    clearInterval(timer);
    time = maxTime;

    document.getElementById("timer").innerHTML = time + " сек";
    document.getElementById("timer").style.color = "yellow";

    timer = setInterval(function() {

        time--;
        document.getElementById("timer").innerHTML = time + " сек";

        // 10 секунд үлдвэл улаан өнгөтэй болно
        if (time <= 10) {
            document.getElementById("timer").style.color = "red";
        }

        // Хугацаа дуусахад автоматаар шалгах
        if (time == 0) {
            clearInterval(timer);
            shalgah();
            document.getElementById("result").innerHTML += "<br>Хугацаа дууслаа!";
        }

    }, 1000);
}

// ONINPUT EVENT
function changeAnswer(input) {
    input.style.border = "2px solid gray";
}

// ONKEYDOWN EVENT
function enterCheck(event) {
    if (event.key == "Enter" &&
        document.getElementById("check").disabled == false) {
        shalgah();
    }
}

// ЯЛАЛТ, ХОЖИГДЛЫН ДЭЛГЭЦ ГАРГАХ FUNCTION
function showEnding(type, message, extra) {

    const box = document.getElementById("ending");
    const text = document.getElementById("endText");

    const icons = (type == "win")
        ? ["🎉", "🏆", "🥳", "⭐", "🎊","👏🏻","🤩", "❤️‍🔥"]
        : ["😈", "👿", "🤣", "💀", "🔥","😭", "💔", "😢", "🥀"];

    box.className = "show " + type;
    document.getElementById("endEmoji").innerHTML = (type == "win") ? "🏆" : "😈";
    document.getElementById("endSub").innerHTML = extra;
    text.textContent = "";

    // Текстийг үсэг үсгээр бичих
    let i = 0;
    clearInterval(endTimer);

    endTimer = setInterval(function() {
        text.textContent += message.charAt(i);
        i++;
        if (i >= message.length) {
            clearInterval(endTimer);
        }
    }, 70);

    // Дээрээс emoji унуулах
    for (let n = 0; n < 40; n++) {

        const p = document.createElement("span");

        p.className = "piece";
        p.textContent = icons[Math.floor(Math.random() * icons.length)];
        p.style.left = Math.random() * 100 + "vw";
        p.style.animationDuration = (3 + Math.random() * 3) + "s";
        p.style.animationDelay = (Math.random() * 2) + "s";

        document.body.appendChild(p);

        setTimeout(function() { p.remove(); }, 8000);
    }
}

// Дэлгэц хааж тоглоомыг дахин эхлүүлэх
function closeEnding() {

    clearInterval(endTimer);
    document.getElementById("ending").className = "";

    document.querySelectorAll(".piece").forEach(function(p) {
        p.remove();
    });

    restartGame();
}
