// Створіть об'єкт "weather" з властивостями "temperature", "humidity", "windSpeed". Додайте до об'єкту метод, який повертає "true", якщо температура нижче 0 градусів Цельсія, та "false", якщо температура вище або рівна 0 градусів Цельсія. Температуру потрібно отримати з prompt(). Якщо метод повернув "true" вивести повідомлення “температура нижче 0 градусів Цельсія” і навпаки

const weather = {
  temperature: 9,
  humidity: 900,
  windSpeed: 9 + "m/h",
  whichTemperaturem(temperature) {
    if (temperature < 0) {
      console.log("температура нижче 0 градусів Цельсія");
    } else {
      console.log("температура вище 0 градусів Цельсія");
    }
    return temperature;
  },
};
console.log(
  weather.whichTemperaturem(Number(prompt("яка зараз температура?"))),
);
