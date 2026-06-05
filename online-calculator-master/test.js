






const myAccount = {
    balance:1000,
    deposit: function(amount) {
        this.balance += amount;
        console.log(`Desposited $ {amount}. New balance: ${this.balance}`);
    },
    withdraw: function(amount) {
        if (amount <= this.balance) {
            this.balance -=amount;
            console.log(`Withdrew ${amount}. New balance: ${this.balance}`);
        } else {
            console.log("insufficient fundz");
        }
    }
};

myAccount.deposit(2503);
myAccount.withdraw(3000);
console.log(myAccount.balance);






























































