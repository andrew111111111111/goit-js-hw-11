//Створіть об'єкт "movie" з властивостями "title", "director", "year", "rating". Додайте до об'єкту метод, який повертає "true", якщо рейтинг фільму вище 8, та "false", якщо рейтинг фільму 8 або нижче. Вивести значення властивостей в консоль.

const movie = {
  title: "Breaking Bad",
  director: "Браян Кренстон",
  year: 2008 + "-" + 2013,
  rating: 9.5,
  meetsRatingThreshold(rating) {
    if (rating >= 8) {
      console.log("фільм непоганий");
    } else {
      console.log("фільм погaний");
    }
    return rating;
  },
};
console.log(movie.meetsRatingThreshold(8.9));
console.log(movie.meetsRatingThreshold(7.4));
console.log(movie.meetsRatingThreshold(8));
