
// - შექმენი Car კლასი.
// - constructor-ში მიიღე 4 პარამეტრი: brand, model, year, color.
// - თითოეული პარამეტრი შეინახე ობიექტის შესაბამის თვისებაში.

// კლასში დაამატე შემდეგი მეთოდები:
// - getInfo() — დააბრუნოს მანქანის სრული ინფორმაცია ერთი წინადადების სახით.
// - changeColor(newColor) — შეცვალოს მანქანის ფერი.
// - getAge() — დააბრუნოს მანქანის ასაკი (მიმდინარე წლიდან გამომდინარე).
// - startEngine() — გამოიტანოს კონსოლში შეტყობინება, რომ მანქანის ძრავა ჩაირთო.

// ამ შექმნილ მანქანის ობიექტზე:
// 1. გამოიძახე getInfo() და გამოიტანე შედეგი.
// 2. შეცვალე მანქანის ფერი changeColor() მეთოდით.
// 3. ცვლილების შემდეგ კვლავ გამოიძახე getInfo().
// 4. გამოიძახე getAge() და გამოიტანე მანქანის ასაკი.
// 5. გამოიძახე startEngine().


class Car{
    constructor(brand,model,year,color){
        this.brand = brand
        this.model = model
        this.year = year
        this.color = color
    }
    getInfo(){
        return this.brand+' '+this.model+' '+this.year+' '+this.color
    }
    changeColor(newColor){
        this.color = newColor
    }
    getAge(){
        return 2026-this.year
    }
    startEngine(){
        console.log('engine starts working');
    }

}


let car1 = new Car('BMW','M5',2020,'Black')

console.log(car1.getInfo());

car1.changeColor('White')

console.log(car1.getInfo());

console.log(car1.getAge());


car1.startEngine()