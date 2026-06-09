const User = require('../lab2');

describe("Lab 2 Testing (User Class):", () => {
    let user;

    beforeEach(() => {
        user = new User("Esraa", "Meaw");
    });

    it("should add a product to the cart array", () => {
        const product = { name: "Laptop", price: 1000 };
        user.addToCart(product);
        
        expect(user.cart.length).toBe(1);
        expect(user.cart[0]).toEqual(product);
    });

    it("should calculate the total price of all products in the cart", () => {
        user.addToCart({ name: "Book", price: 50 });
        user.addToCart({ name: "Pen", price: 10 });
        
        expect(user.calculateTotalCartPrice()).toBe(60);
    });

    describe("checkout method", () => {
        let fakePaymentModel;

        beforeEach(() => {
            fakePaymentModel = jasmine.createSpyObj('paymentModel', ['goToVerifyPage', 'returnBack', 'isVerify']);
        });

        it("should call all necessary paymentModel methods during checkout", () => {
            fakePaymentModel.isVerify.and.returnValue(true);
            
            user.checkout(fakePaymentModel);

            expect(fakePaymentModel.goToVerifyPage).toHaveBeenCalled();
            expect(fakePaymentModel.returnBack).toHaveBeenCalled();
            expect(fakePaymentModel.isVerify).toHaveBeenCalled();
        });

        it("should return true if the payment is successfully verified", () => {
            fakePaymentModel.isVerify.and.returnValue(true);

            const result = user.checkout(fakePaymentModel);
            expect(result).toBe(true);
        });

        it("should return false if the payment is NOT verified", () => {
            fakePaymentModel.isVerify.and.returnValue(false);

            const result = user.checkout(fakePaymentModel);
            expect(result).toBe(false);
        });
    });
});