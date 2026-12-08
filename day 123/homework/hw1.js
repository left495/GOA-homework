// შექმენი class სახელად BankAcc

// კონსტრუქტორში უნდა გქონდეთ მომხმარებლის სახელი და აქაუნთის ნომერი

// 1. შექმენით Private Property #balance, რომლის საწყისი მნიშვნელობა იქნება 1000.
// 2. შექმენით Getter balance, რომელიც დააბრუნებს ანგარიშზე არსებულ თანხას.
//    - თუ თანხა 0 ია დააბრუნოს "broke"
//    - სხვა შემთხვევაშ დააბრუნოს თანხა
// 3. შექმენით Setter balance, რომელიც მიიღებს ახალ თანხას, მაგრამ:
//    - თუ თანხა 0-ზე ნაკლებია, დაბეჭდოს "Invalid balance!".
//    - სხვა შემთხვევაში განაახლოს ანგარიშის ბალანსი.
// 4. შექმენით მეთოდი deposit(amount), რომელიც ანგარიშზე დაამატებს თანხას.
// 5. შექმენით მეთოდი withdraw(amount), რომელიც ანგარიშიდან თანხას გამოიტანს, მაგრამ თუ ანგარიშზე საკმარისი თანხა არ არის, დაბეჭდოს "Not enough money!".
// 6. შექმენით მეთოდი showAccountInfo(), რომელიც დაბეჭდავს:
//    - მფლობელის სახელს;
//    - ანგარიშის ნომერს;
//    - მიმდინარე ბალანსს.
// შექმენით ორი ანგარიში და ორივე ანგარიშზე გამოიძახეთ ყველა მეთოდი რაც ამ კლასს გააჩნია


class BankAcc{
    #balance
    constructor(name,num,balance){
        this.#balance = balance
        this.name = name
        this.num = num
        
    }

    get balance(){
        if(this.#balance==0){
            return 'broke'
        }else{
            return this.#balance
        }
    }

    set balance(newBalance){
        if(newBalance<0){
            console.log( 'Invalid Balance!')
        }
        this.#balance = newBalance
    }

    deposit(amount){
        this.#balance+=amount
    }
    withdraw(amount){
        if (this.#balance<amount){
            console.log("Not enough money!");
        }else{
            this.#balance = amount
        }
    }
    showAccountInfo(){
        console.log(this);
        
    }
}


let balance1 = new BankAcc('tsotne','fir',3000)

let balance2 = new BankAcc('tsotne','sec',200)

console.log(balance1.balance);
console.log(balance2.balance);

balance1.balance = 10000
balance2.balance = 400


balance1.deposit(50)
balance2.deposit(100)

balance1.withdraw(50)
balance2.withdraw(100)

console.log(balance1.showAccountInfo());
console.log(balance2.showAccountInfo());


console.log(balance1.balance);
console.log(balance2.balance);




// 4. შექმენით მეთოდი deposit(amount), რომელიც ანგარიშზე დაამატებს თანხას.
// 5. შექმენით მეთოდი withdraw(amount), რომელიც ანგარიშიდან თანხას გამოიტანს, მაგრამ თუ ანგარიშზე საკმარისი თანხა არ არის, დაბეჭდოს "Not enough money!".
// 6. შექმენით მეთოდი showAccountInfo(), რომელიც დაბეჭდავს:
//    - მფლობელის სახელს;
//    - ანგარიშის ნომერს;
//    - მიმდინარე ბალანსს.
// შექმენით ორი ანგარიში და ორივე ანგარიშზე გამოიძახეთ ყველა მეთოდი რაც ამ კლასს გააჩნია
