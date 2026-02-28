// Створіть об'єкт "bankAccount" з властивостями "ownerName", "accountNumber", "balance". Додайте до об'єкту метод "deposit", який дозволяє додавати гроші на рахунок, та метод "withdraw", який дозволяє знімати гроші з рахунку. Використайте cofirm() щоб поповнити рахунок або отримати готівку та prompt() щоб дізнатися сумму. Після проведення операції виводити повідомлення про залишок на рахунку.
let bankMoney = 1000;
let yourMoney = 200;
const bankAccoun = {
  ownerName: "Bank",
  accountNumber: "+8 800 555 35 35",
  balance: "300$",
  deposit(yourMoney) {
    if (bankMoney < yourMoney) {
      console.error();
    } else {
      confirm((bankMoney -= yourMoney));
    }

    return bankMoney;
  },
  withdraw(bankMoney) {
    if (bankMoney > yourMoney) {
      console.error();
    } else {
      yourMoney -= bankMoney;
    }
    return yourMoney;
  },
};
console.log(bankAccoun.deposit(Number(prompt("скільки зняти грошей"))));
console.log(bankAccoun.withdraw(Number(prompt("скільки зняти грошей"))));
