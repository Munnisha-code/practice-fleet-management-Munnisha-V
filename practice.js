//1. Create individual vehicles with properties like type, make, model, year, and mileage.
//2. Add a method to update the mileage of a vehicle when it is used.
//3. Add a method to display the details of the vehicle in a user-friendly format.
//4. Instantiate multiple vehicles from the class and test your methods.

// Task 1:
// Define the Vehicle Class:
//○ The constructor should include properties: type, make, model, year, and mileage.
//○ Use default values for mileage (e.g., 0).

class Vehicle{ 
    constructor(type, make, model, year, mileage = 0){

    this.type = type;
    this.make = make;
    this.model = model;
    this.year = year;
    this.mileage = mileage;
}

// Tsak 2: 
//drive(distance): Increases the vehicle’s mileage by the given distance (in kilometers or miles).
//getDetails(): Returns a formatted string describing the vehicle’s details.

  drive(distance){
    this.mileage += distance;
  }

  getDetails(){
    console.log(`vehicle Type: ${this.type}
                         Make: ${this.make}
                         Model: ${this.model}
                         Year: ${this.year}
                         Mileage: ${this.mileage}`);
  }
}
// Task 3:
//Create and Use Vehicle Objects:
//○ Instantiate at least three vehicle objects with different properties (e.g.,a car, a truck, and a motorcycle).
// ○ Use the drive method to simulate trips and update mileage.
// ○ Use the getDetails method to print each vehicle’s updated information.
 

const vehicle1 = new Vehicle("Car", "Volvo", "66", 1982, 486000);
const vehicle2 = new Vehicle("Truck", "Ford", "F-150", 2026);
const vehicle3 = new Vehicle("Motorcycle", "Honda", "Rebel 300", 1998, 78000);

vehicle1.getDetails();
vehicle2.getDetails();
vehicle3.getDetails();

vehicle2.drive(375);
vehicle2.getDetails();

vehicle3.drive(475)
vehicle3.getDetails();
