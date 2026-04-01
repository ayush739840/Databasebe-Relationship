const mongoose =require("mongoose");
const {Schema}=mongoose;
main()
.then(()=>{
    console.log("connection is succssfull");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/relationDemo');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/relaionDemo');` if your database has auth enabled
}

const orderSchema = new Schema({
    item:String,
    price:Number,
});



const customerSchema = new Schema({
    name:String,
    orders:[
        {
            type: Schema.Types.ObjectId,
            ref: "Order"
        },
    ],
});

// customerSchema.pre('findOneAndDelete', function() {
//   console.log(' PRE MIDDLEWARE'); // Will be executed
// });


customerSchema.post('findOneAndDelete', async (customer)=> {
//   console.log(' POST MIDDLEWARE'); // Will be executed
    if(customer.orders.length)  {
        let res =  await Order.deleteMany({ _id : { $in : customer.orders}});
        console.log(res);
    }    

});
const Order = mongoose.model("Order" ,orderSchema);
const Customer = mongoose.model("Customer",customerSchema);

// const addCustomer = async () =>{
//     let cust1 = new Customer({
//         name: "rahul kumar",
//     });
//     let order1 = await Order.findOne({item:"samosa"});
//     let order2= await Order.findOne({item:"chips"});
//     cust1.orders.push(order1);
//     cust1.orders.push(order2);

//     let res = await cust1.save();
//     console.log(res);
// }
// addCustomer();

// const addOrders = async ()=>{
//     let res = await Order.insertMany([
//         {item: "samosa" , price:12},
//         {item: "chips" , price:10},
// //         {item: "chocolate" , price:45},
// //         {item: "burger" , price:92},
//    ] )
// //     console.log(res);
// }

// addOrders();

// const addCust = async()=>{
//     let newCust =new Customer({
//         name: "Salman",
//     });

//     let newOrder = new Order({
//         item : "coke",
//         price : 250,
//     });
    
//     newCust.orders.push(newOrder);
//     await newOrder.save();
//     await newCust.save();
//     console.log("insertion successfull added new customer");
// }
// addCust();



const delcus = async ()=>{
    let res = await Customer.findByIdAndDelete("69bcb40000bb09d70cb19e96");
    console.log(res);
}

delcus();

// const addcust = async()=>{
//     let newCust =new Customer({
//         name: "visal",
//     });

//     const newOrder = await Order.findById('69bdf6d5fc2f4b592c05be9a');
    
//     newCust.orders.push(newOrder);
//     // await newOrder.save();
//     await newCust.save();
//     console.log("insertion again successfull added new customer");
// }
// addcust();