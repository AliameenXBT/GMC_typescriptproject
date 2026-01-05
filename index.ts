// interface Vehicle {
//   make: string;
//   model: string;
//   year: number;
//   start(): void;
// }

// class Car implements Vehicle {
//   make: string;
//   model: string;
//   year: number;

//   constructor(make: string, model: string, year: number) {
//     this.make = make;
//     this.model = model;
//     this.year = year;
//   }

//   start(): void {
//     console.log("Car engine started");
//   }
// }

// const myNewCar = new Car("Toyota", "Corolla", 2022);
// myNewCar.start();

interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}

class Automobile implements Vehicle {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  start(): void {
    console.log("Car engine started");
  }
}

const myNewCar = new Automobile("Toyota", "Corolla", 2022);
myNewCar.start();