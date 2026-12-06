// EASY - 40 лого

const easy = ["adidas", "afterEffect", "amazon", "android", "apple",
    "appleMusic", "bts", "chat gbt", "chrome", "claude",
    "css", "disnep", "excel", "facebook", "github",
    "goldenState", "google", "html", "Illustrator", "js",
    "kfc", "mandakh", "messenger", "meta", "nba",
    "nike", "pepsi", "photoshop", "pinterest", "playstation",
    "playStore", "powerPoint", "safari", "snapChat", "telegram",
    "threads", "tik tok", "viber", "windows", "youtube"];


// MEDIUM - 35 лого

const medium = ["alienware", "audi", "baskinRobins", "beats", "champoin",
    "chanel", "converse", "domino", "fendi", "gobi",
    "gucci", "lacoste", "lakers", "lexus", "lg",
    "louisVuitton", "mcDonald's", "mega", "mercedesBenz",
    "mitsubishi", "monster", "newBalance", "olympic", "puma",
    "redbull", "reebok", "rolex", "shell", "spotify", "starbucks",
    "tacoBell", "tesla", "underArmour", "unity", "versage"];


// HARD - 25 лого

const hard = ["autoCAD", "blender", "bootstrap", "canva", "carsair",
    "eMongolia", "haanBank", "hyperX", "Indesign", "java",
    "kappa", "loewe", "motarola", "omega", "oneDrive",
    "phyton", "PremierePro", "qantas", "swarovski", "swift",
    "teams", "turboVpn", "ubCard", "vsCode", "wwf"];


// Тогтмол утгууд

const maxTime = 60;
const logoCount = 5;


// Хувьсагчид

let level = 1;
let songolt = [];
let time = maxTime;
let timer;
let passCount;



// Үе шатны мэдээлэл

const levels = {
    1: "EASY",
    2: "MEDIUM",
    3: "HARD"
};


// Файлын нэрээс ялгаатай зөв хариултууд

const correctNames = {
    "chat gbt": "ChatGPT",
    "disnep": "Disney",
    "phyton": "Python",
    "champoin": "Champion",
    "versage": "Versace",
    "carsair": "Corsair",
    "motarola": "Motorola",
    "baskinRobins": "Baskin Robbins",
    "afterEffect": "After Effects",
    "js": "JavaScript",
    "goldenState": "Golden State",
    "tik tok": "TikTok"
};


// Том жижиг үсэг, хоосон зайг зохицуулах

function normalize(text) {

    return text.toLowerCase().replace(/[\s'-]/g, "");

}


// ҮЕ ЭХЛҮҮЛЭХ FUNCTION

function startLevel() {

    let logos;
    let folder;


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

    document.getElementById("next").style.display = "none";

    document.getElementById("restart").style.display = "none";

    document.getElementById("check").disabled = false;


    // WHILE ашиглан давхардахгүй 5 лого сонгох

    while (songolt.length < logoCount) {

        let r = Math.floor(Math.random() * logos.length);

        if (songolt.indexOf(logos[r]) == -1) {

            songolt.push(logos[r]);

        }
    }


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

        document.getElementById("next").style.display =
            "inline-block";

        document.getElementById("restart").style.display =
            "none";

        document.getElementById("result").style.color =
            "lightgreen";


        // Сүүлийн үеийг давсан бол

        if (level == 3) {

            document.getElementById("result").innerHTML +=
                "<br>Баяр хүргэе! Та бүх үеийг амжилттай давлаа!";

        }

        else {

            document.getElementById("result").innerHTML +=
                "<br>Та энэ үеийг амжилттай давлаа!";

        }
    }


    // Үе даваагүй бол

    else {

        document.getElementById("next").style.display =
            "none";

        document.getElementById("restart").style.display =
            "inline-block";

        document.getElementById("result").style.color =
            "salmon";


        if (level == 3) {

            document.getElementById("result").innerHTML +=
                "<br>Та сүүлийн үеийг давж чадсангүй. Дахин эхлүүлнэ үү!😈";

        }

        else {

            document.getElementById("result").innerHTML +=
                "<br>Та энэ үеийг давж чадсангүй.";

            document.getElementById("result").innerHTML +=
                "<br>Хамгийн багадаа " + passCount +
                " зөв хариулах шаардлагатай.";

        }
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

        document.getElementById("next").style.display =
            "none";

        document.getElementById("restart").style.display =
            "inline-block";

    }
}


// ЭХНЭЭС ЭХЛЭХ FUNCTION

function restartGame() {

    clearInterval(timer);

    level = 1;

    startLevel();

}


// 60 СЕКУНД ТООЛОХ FUNCTION

function startTimer() {

    clearInterval(timer);

    time = maxTime;

    document.getElementById("timer").innerHTML =
        time + " сек";

    document.getElementById("timer").style.color =
        "yellow";


    timer = setInterval(function() {

        time--;

        document.getElementById("timer").innerHTML =
            time + " сек";


        // 10 секунд үлдвэл улаан өнгөтэй болно

        if (time <= 10) {

            document.getElementById("timer").style.color =
                "red";

        }


        // Хугацаа дуусахад автоматаар шалгах

        if (time == 0) {

            clearInterval(timer);

            shalgah();

            document.getElementById("result").innerHTML +=
                "<br>Хугацаа дууслаа!";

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