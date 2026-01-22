import { initializeTransaction, verifyTransaction } from "../services/transaction";

(async () => {
    console.log("Paystack key:", process.env.PAYSTACK_SECRET_KEY);

    const email = "customer@test.com";
    const amount = 5000; // NGN 5,000
    const data = await initializeTransaction(amount, email);
    console.log("Init Payment Response:", data);
    console.log("Paystack key:", process.env.PAYSTACK_SECRET_KEY);

})();

(async () => {
    const reference = 'jdmceqrmdx'
    const data = await verifyTransaction(reference);
    console.log("Verify Payment Response:", data);
})();