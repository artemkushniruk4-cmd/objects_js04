// Дочекаємося завантаження сторінки для безпечного виведення
document.addEventListener("DOMContentLoaded", function () {
    const output = document.getElementById('output');

    // Функція для красивого виведення результатів на сторінку
    function printResult(title, content) {
        output.innerHTML += '<h3>' + title + '</h3><p>' + content + '</p><hr>';
    }

    // ========================================================
    // ЗАВДАННЯ 1: Об'єкт "Час" (Time)
    // ========================================================
    const timeObj = {
        hours: 10,
        minutes: 59,
        seconds: 58,

        // 1. Метод відображення часу у форматі hh:mm:ss
        showTime: function () {
            // Додаємо нуль попереду, якщо число менше 10 (наприклад, 09 замість 9)
            const h = String(this.hours).padStart(2, '0');
            const m = String(this.minutes).padStart(2, '0');
            const s = String(this.seconds).padStart(2, '0');
            return h + ':' + m + ':' + s;
        },

        // 2. Метод, який додає одну секунду
        addOneSecond: function () {
            this.seconds++;
            if (this.seconds >= 60) {
                this.seconds = 0;
                this.minutes++;
                if (this.minutes >= 60) {
                    this.minutes = 0;
                    this.hours++;
                    if (this.hours >= 24) {
                        this.hours = 0;
                    }
                }
            }
        },

        // 3. Метод, який віднімає одну секунду
        subtractOneSecond: function () {
            this.seconds--;
            if (this.seconds < 0) {
                this.seconds = 59;
                this.minutes--;
                if (this.minutes < 0) {
                    this.minutes = 59;
                    this.hours--;
                    if (this.hours < 0) {
                        this.hours = 23;
                    }
                }
            }
        }
    };

    // Демонстрація роботи об'єкта Часу
    let timeLog = "Початковий час: <b>" + timeObj.showTime() + "</b><br>";

    timeObj.addOneSecond();
    timeLog += "Додали 1 секунду: <b>" + timeObj.showTime() + "</b><br>";

    timeObj.addOneSecond();
    timeLog += "Додали ще 1 секунду (перехід години): <b>" + timeObj.showTime() + "</b><br>";

    timeObj.subtractOneSecond();
    timeLog += "Відняли 1 секунду назад: <b>" + timeObj.showTime() + "</b>";

    printResult("Завдання 1: Робота з часом", timeLog);

    // ========================================================
    // ЗАВДАННЯ 2: Об'єкт "Автомобіль" (Car)
    // ========================================================
    const car = {
        manufacturer: "Toyota",
        model: "Camry",
        year: 2021,
        averageSpeed: 90 // км/год
    };

    // 1. Функція для виведення інформації про автомобіль
    function showCarInfo(carObject) {
        return "Виробник: " + carObject.manufacturer + "<br>" +
            "Модель: " + carObject.model + "<br>" +
            "Рік випуску: " + carObject.year + " р.<br>" +
            "Середня швидкість: " + carObject.averageSpeed + " км/год";
    }

    // 2. Функція для підрахунку часу подорожі з перервами
    function calculateTravelTime(carObject, distance) {
        // Чистий час у дорозі (години)
        const pureDrivingTime = distance / carObject.averageSpeed;

        // Кількість зупинок: кожні 4 години потрібна 1 година відпочинку.
        // Якщо час ділиться рівно на 4 (наприклад, 4 або 8 годин), остання година прибуття не рахується як перерва,
        // тому використовуємо Math.floor((pureDrivingTime - 0.001) / 4)
        const restStops = Math.floor((pureDrivingTime - 0.001) / 4);

        const totalTime = pureDrivingTime + restStops;
        return totalTime.toFixed(2); // Округлення до 2 знаків після коми
    }

    // Демонстрація роботи з автомобілем
    const carInfo = showCarInfo(car);
    printResult("Завдання 2.1: Інформація про автомобіль", carInfo);

    const distance = 450; // Приклад відстані в км
    const neededTime = calculateTravelTime(car, distance);
    printResult("Завдання 2.2: Розрахунок часу для подорожі",
        "Відстань: <b>" + distance + " км</b><br>" +
        "Необхідно часу (з урахуванням перерв по 1 год через кожні 4 год): <b>" + neededTime + " год.</b>");
});

// 4. *Метод показу поточного часу на сторінку через document.write()
// Цей рядок виконається безпосередньо під час завантаження скрипту, як просить завдання
document.write('<div style="max-width:800px; margin:20px auto; padding:10px 25px; font-family:Arial; color:#7f8c8d; font-size:14px; border-top:1px dashed #ccc;">' +
    '<b>Завдання 1.4 (*document.write):</b> Поточний статичний час об\'єкта: ' + 10 + ':' + 59 + ':' + 58 +
    '</div>');
