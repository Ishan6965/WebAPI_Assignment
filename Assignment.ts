// PART 1: Encapsulation & Access Modifiers

// 1. Student
class Student {
    private name: string;
    private age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    public displayDetails(): void {
        console.log(`Name: ${this.name}, Age: ${this.age}`);
    }
}

// 2. BankAccount
class BankAccount {
    private balance: number;

    constructor(initialBalance: number = 0) {
        this.balance = initialBalance;
    }

    public deposit(amount: number): void {
        if (amount > 0) this.balance += amount;
        this.displayBalance();
    }

    public withdraw(amount: number): void {
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;
        } else {
            console.log("Insufficient funds or invalid amount.");
        }
        this.displayBalance();
    }

    public displayBalance(): void {
        console.log(`Final Balance: $${this.balance}`);
    }
}

// 3. Employee (Salary Getter/Setter)
class EmployeeSalary {
    private name: string;
    private salary: number;

    constructor(name: string, salary: number) {
        this.name = name;
        this.salary = salary;
    }

    public setSalary(salary: number): void {
        if (salary >= 0) this.salary = salary;
    }

    public getSalary(): number {
        return this.salary;
    }
}

// 4. Mobile
class Mobile {
    private price: number;

    constructor(price: number) {
        this.price = price;
    }

    public setPrice(price: number): void {
        if (price >= 0) this.price = price;
    }

    public getPrice(): number {
        return this.price;
    }
}

// 5. Rectangle
class Rectangle {
    private length: number = 0;
    private width: number = 0;

    public setDimensions(length: number, width: number): void {
        this.length = length;
        this.width = width;
    }

    public calculateArea(): number {
        return this.length * this.width;
    }
}

// 6. PasswordManager
class PasswordManager {
    private password: string;

    constructor(password: string) {
        this.password = password;
    }

    public checkPassword(input: string): boolean {
        return this.password === input;
    }
}

// 7. Product
class Product {
    private stock: number;

    constructor(initialStock: number = 0) {
        this.stock = initialStock >= 0 ? initialStock : 0;
    }

    public addStock(quantity: number): void {
        if (quantity > 0) this.stock += quantity;
    }

    public sellProduct(quantity: number): void {
        if (quantity > 0 && this.stock - quantity >= 0) {
            this.stock -= quantity;
        } else {
            console.log("Not enough stock available.");
        }
    }
}

// 8. Person (Age Validation)
class Person {
    private age: number = 1;

    public setAge(age: number): void {
        if (age >= 1 && age <= 100) {
            this.age = age;
        } else {
            console.log("Age must be between 1 and 100.");
        }
    }

    public getAge(): number {
        return this.age;
    }
}

// PART 2: Inheritance

// 9. Animal & Dog
class Animal {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }

    public eat(): void {
        console.log(`${this.name} is eating.`);
    }
}

class Dog extends Animal {
    public bark(): void {
        console.log(`${this.name} is barking.`);
    }
}

// 10. Person & Student
class BasePerson {
    public name: string;
    public age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}

class CollegeStudent extends BasePerson {
    public studentId: string;

    constructor(name: string, age: number, studentId: string) {
        super(name, age);
        this.studentId = studentId;
    }
}

// 11. Vehicle & Car
class Vehicle {
    public brand: string;
    public speed: number;

    constructor(brand: string, speed: number) {
        this.brand = brand;
        this.speed = speed;
    }
}

class Car extends Vehicle {
    public numberOfDoors: number;

    constructor(brand: string, speed: number, numberOfDoors: number) {
        super(brand, speed);
        this.numberOfDoors = numberOfDoors;
    }
}

// 12. Employee & Manager
class BaseEmployee {
    public name: string;
    public salary: number;

    constructor(name: string, salary: number) {
        this.name = name;
        this.salary = salary;
    }
}

class Manager extends BaseEmployee {
    public department: string;

    constructor(name: string, salary: number, department: string) {
        super(name, salary);
        this.department = department;
    }
}

// 13. Shape, Circle, Square
class BaseShape {
    public display(): void {
        console.log("Displaying shape.");
    }
}

class CircleShape extends BaseShape { }
class SquareShape extends BaseShape { }

// 14. Device, Laptop, Mobile
class Device {
    public turnOn(): void {
        console.log("Device is turning on.");
    }
}

class Laptop extends Device { }
class MobileDevice extends Device { }

// 15. Account, SavingsAccount, CurrentAccount
class Account {
    public accountHolder: string;

    constructor(accountHolder: string) {
        this.accountHolder = accountHolder;
    }
}

class SavingsAccount extends Account {
    public interestRate: number;

    constructor(accountHolder: string, interestRate: number) {
        super(accountHolder);
        this.interestRate = interestRate;
    }
}

class CurrentAccount extends Account {
    public overdraftLimit: number;

    constructor(accountHolder: string, overdraftLimit: number) {
        super(accountHolder);
        this.overdraftLimit = overdraftLimit;
    }
}

// 16. Food & Pizza
class Food {
    public name: string;
    public price: number;

    constructor(name: string, price: number) {
        this.name = name;
        this.price = price;
    }
}

class Pizza extends Food {
    public size: string;

    constructor(name: string, price: number, size: string) {
        super(name, price);
        this.size = size;
    }
}

// PART 3: Method Overriding (Polymorphism)

// 17. Animal Sounds
class PolyAnimal {
    public makeSound(): void {
        console.log("Generic animal sound");
    }
}

class PolyDog extends PolyAnimal {
    public override makeSound(): void {
        console.log("Woof!");
    }
}

class PolyCat extends PolyAnimal {
    public override makeSound(): void {
        console.log("Meow!");
    }
}

// 18. Shape Area
class PolyShape {
    public calculateArea(): number {
        return 0;
    }
}

class PolyCircle extends PolyShape {
    constructor(private radius: number) {
        super();
    }

    public override calculateArea(): number {
        return Math.PI * this.radius * this.radius;
    }
}

class PolyRectangle extends PolyShape {
    constructor(private length: number, private width: number) {
        super();
    }

    public override calculateArea(): number {
        return this.length * this.width;
    }
}

// 19. Vehicle Move
class PolyVehicle {
    public move(): void {
        console.log("Vehicle is moving.");
    }
}

class PolyCar extends PolyVehicle {
    public override move(): void {
        console.log("Car is driving on the road.");
    }
}

class PolyBike extends PolyVehicle {
    public override move(): void {
        console.log("Bike is riding on two wheels.");
    }
}

class PolyAirplane extends PolyVehicle {
    public override move(): void {
        console.log("Airplane is flying in the sky.");
    }
}

// 20. Employee Salary Calculation
class PolyEmployee {
    public calculateSalary(): number {
        return 0;
    }
}

class FullTimeEmployee extends PolyEmployee {
    constructor(private monthlySalary: number) {
        super();
    }

    public override calculateSalary(): number {
        return this.monthlySalary;
    }
}

class PartTimeEmployee extends PolyEmployee {
    constructor(private hoursWorked: number, private hourlyRate: number) {
        super();
    }

    public override calculateSalary(): number {
        return this.hoursWorked * this.hourlyRate;
    }
}

// 21. Payment Methods
class Payment {
    public pay(): void {
        console.log("Processing payment.");
    }
}

class CashPayment extends Payment {
    public override pay(): void {
        console.log("Paid using cash.");
    }
}

class CardPayment extends Payment {
    public override pay(): void {
        console.log("Paid using card.");
    }
}

class OnlinePayment extends Payment {
    public override pay(): void {
        console.log("Paid online.");
    }
}

// 22. Notification
class NotificationBase {
    public send(): void {
        console.log("Sending notification.");
    }
}

class EmailNotification extends NotificationBase {
    public override send(): void {
        console.log("Sending Email notification.");
    }
}

class SMSNotification extends NotificationBase {
    public override send(): void {
        console.log("Sending SMS notification.");
    }
}

// 23. Printer
class Printer {
    public print(): void {
        console.log("Printing document.");
    }
}

class ColorPrinter extends Printer {
    public override print(): void {
        console.log("Printing in full color.");
    }
}

class BlackAndWhitePrinter extends Printer {
    public override print(): void {
        console.log("Printing in black and white.");
    }
}

// 24. Instrument
class Instrument {
    public play(): void {
        console.log("Playing instrument.");
    }
}

class Guitar extends Instrument {
    public override play(): void {
        console.log("Strumming the guitar.");
    }
}

class Piano extends Instrument {
    public override play(): void {
        console.log("Playing the piano keys.");
    }
}

class Drum extends Instrument {
    public override play(): void {
        console.log("Beating the drums.");
    }
}

// PART 4: Abstract Classes

// 25. Abstract Shape
abstract class AbstractShape {
    abstract calculateArea(): number;
}

class AbstractCircle extends AbstractShape {
    constructor(private radius: number) {
        super();
    }

    calculateArea(): number {
        return Math.PI * this.radius ** 2;
    }
}

// 26. Abstract Animal
abstract class AbstractAnimal {
    abstract makeSound(): void;
}

class AbstractDog extends AbstractAnimal {
    makeSound(): void {
        console.log("Bark!");
    }
}

class AbstractCat extends AbstractAnimal {
    makeSound(): void {
        console.log("Meow!");
    }
}

// 27. Abstract Vehicle
abstract class AbstractVehicle {
    abstract start(): void;

    stop(): void {
        console.log("Vehicle stopped.");
    }
}

class AbstractCar extends AbstractVehicle {
    start(): void {
        console.log("Car engine started.");
    }
}

// 28. Abstract Employee
abstract class AbstractEmployee {
    abstract calculateSalary(): number;
}

class AbstractFullTimeEmployee extends AbstractEmployee {
    constructor(private annualSalary: number) {
        super();
    }

    calculateSalary(): number {
        return this.annualSalary / 12;
    }
}

class AbstractPartTimeEmployee extends AbstractEmployee {
    constructor(private hours: number, private rate: number) {
        super();
    }

    calculateSalary(): number {
        return this.hours * this.rate;
    }
}

// 29. Abstract Payment
abstract class AbstractPayment {
    abstract processPayment(amount: number): void;
}

class AbstractCashPayment extends AbstractPayment {
    processPayment(amount: number): void {
        console.log(`Processed $${amount} via Cash.`);
    }
}

class AbstractCardPayment extends AbstractPayment {
    processPayment(amount: number): void {
        console.log(`Processed $${amount} via Card.`);
    }
}

// 30. Abstract Appliance
abstract class Appliance {
    abstract operate(): void;

    turnOff(): void {
        console.log("Appliance turned off.");
    }
}

class Fan extends Appliance {
    operate(): void {
        console.log("Fan is spinning.");
    }
}

class WashingMachine extends Appliance {
    operate(): void {
        console.log("Washing machine is washing clothes.");
    }
}

// 31. Abstract Account
abstract class AbstractAccount {
    constructor(protected balance: number) { }
    abstract calculateInterest(): number;
}

class AbstractSavingsAccount extends AbstractAccount {
    calculateInterest(): number {
        return this.balance * 0.04;
    }
}

class FixedDepositAccount extends AbstractAccount {
    calculateInterest(): number {
        return this.balance * 0.075;
    }
}

// 32. Abstract Game
abstract class Game {
    abstract start(): void;
}

class FootballGame extends Game {
    start(): void {
        console.log("Football match kicked off!");
    }
}

class CricketGame extends Game {
    start(): void {
        console.log("Cricket match started with the first bowl!");
    }
}

// PART 5: Interfaces

// 33. StudentDetails Interface & Object
interface StudentDetails {
    name: string;
    age: number;
    address: string;
}

const studentObj: StudentDetails = {
    name: "Ishan",
    age: 22,
    address: "Kathmandu",
};

// 34. EmployeeDetails Interface
interface EmployeeDetails {
    id: number;
    name: string;
    salary: number;
}

class InterfaceEmployee implements EmployeeDetails {
    constructor(public id: number, public name: string, public salary: number) { }
}

// 35. Vehicle Interface
interface IVehicle {
    brand: string;
    speed: number;
    start(): void;
}

class InterfaceCar implements IVehicle {
    constructor(public brand: string, public speed: number) { }

    start(): void {
        console.log(`${this.brand} started at ${this.speed} km/h.`);
    }
}

// 36. Shape Interface
interface IShape {
    calculateArea(): number;
}

class InterfaceRectangle implements IShape {
    constructor(private length: number, private width: number) { }

    calculateArea(): number {
        return this.length * this.width;
    }
}

// 37. Payment Interface
interface IPayment {
    pay(amount: number): void;
}

class InterfaceCashPayment implements IPayment {
    pay(amount: number): void {
        console.log(`Paid $${amount} in cash.`);
    }
}

class InterfaceCardPayment implements IPayment {
    pay(amount: number): void {
        console.log(`Paid $${amount} by card.`);
    }
}

// 38. Animal Interface
interface IAnimal {
    makeSound(): void;
}

class InterfaceDog implements IAnimal {
    makeSound(): void {
        console.log("Woof!");
    }
}

class InterfaceCat implements IAnimal {
    makeSound(): void {
        console.log("Meow!");
    }
}

// 39. User Interface & Admin Class
interface User {
    username: string;
    email: string;
    displayDetails(): void;
}

class Admin implements User {
    constructor(
        public username: string,
        public email: string,
        public role: string
    ) { }

    displayDetails(): void {
        console.log(`Username: ${this.username}, Email: ${this.email}, Role: ${this.role}`);
    }
}

// 40. Device Interface
interface IDevice {
    brand: string;
    model: string;
    turnOn(): void;
}

class InterfaceLaptop implements IDevice {
    constructor(public brand: string, public model: string) { }

    turnOn(): void {
        console.log(`${this.brand} ${this.model} laptop is booting up.`);
    }
}

class InterfaceMobile implements IDevice {
    constructor(public brand: string, public model: string) { }

    turnOn(): void {
        console.log(`${this.brand} ${this.model} mobile is powering on.`);
    }
}
