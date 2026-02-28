//Створіть об’єкт "user", який буде мати властивості "name", "email", "password". Додайте метод "login", який буде перевіряти правильність введеного email та password.

const user = {
  name: "andrew",
  email: "andrewstecenko@gmail.com",
  password: "221212andrew",
  login(email, password) {
    if (this.email === email) {
      if (this.password === password) {
        console.log("true");
      } else {
        console.log("wrong email or password");
      }
    } else {
      console.log("wrong email or password");
    }
    return email + password;
  },
};
console.log(user.login("andrewstecenko@gmail.com", "221112andrew")); // wrong
console.log(user.login("andrew1stecenko@gmail.com", "221212andrew")); // wrong
console.log(user.login("andrewstecenko@gmail.com", "221212andrew")); // true
