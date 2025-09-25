// Base class
class Vehicle {
    constructor(make, model, year) {
      this.make = make;
      this.model = model;
      this.year = year;
    }
  
    start() {
      console.log(`${this.make} ${this.model} is starting...`);
    }
  
    stop() {
      console.log(`${this.make} ${this.model} is stopping.`);
    }
  
    info() {
      return `${this.year} ${this.make} ${this.model}`;
    }
  }
  
  // Subclass: Car (inherits from Vehicle)
  class Car extends Vehicle {
    constructor(make, model, year, doors) {
      super(make, model, year); // Call parent constructor
      this.doors = doors;
    }
  
    honk() {
      console.log(`${this.make} ${this.model} says: Beep beep! 🚗`);
    }
  
    info() {
      return `${super.info()} with ${this.doors} doors`; // extend base method
    }
  }
  
  // Subclass: Motorcycle (inherits from Vehicle)
  class Motorcycle extends Vehicle {
    constructor(make, model, year, type) {
      super(make, model, year);
      this.type = type; // e.g., "sport", "cruiser"
    }
  
    revEngine() {
      console.log(`${this.make} ${this.model} goes VROOM VROOM! 🏍️`);
    }
  
    info() {
      return `${super.info()} (${this.type} bike)`; 
    }
  }
  
  // Usage
  const myCar = new Car("Toyota", "Corolla", 2021, 4);
  const myBike = new Motorcycle("Yamaha", "R1", 2020, "sport");
  
  console.log(myCar.info()); // 2021 Toyota Corolla with 4 doors
  myCar.start();
  myCar.honk();
  myCar.stop();
  
  console.log(myBike.info()); // 2020 Yamaha R1 (sport bike)
  myBike.start();
  myBike.revEngine();
  myBike.stop();
  