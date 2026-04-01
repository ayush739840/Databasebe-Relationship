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

const userSchema= new  Schema({
    username:String,
    email: String
});

const postSchema= new Schema({
    content:String,
    likes:Number,
    user :{
        type:Schema.Types.ObjectId,
        ref :"User",
    },
})

const User = mongoose.model("User" , userSchema);
const Post = mongoose.model("Post",postSchema);

// const addData = async ()=>{
//     let user = await User.findOne({ username: "rahul kumar"});

//     let post2 = new Post({
//         content : "Bye Bye",
//         likes : 24,
//     });

//     post2.user =user;
//     // await user2.save();
//     await post2.save();
// }

// addData();

// const del = async()=>{
//     await Post.findByIdAndDelete("69bd007743242b176fb51f9a");
//     await User.findByIdAndDelete("69bcfe6161e1e6bad3a492b0");
//     console.log("deletion successfull");
// }

// del();

const getData = async ()=>{
    // let result = await Post.findOne({}).populate("user");
    let result = await Post.findOne({}).populate("user" ,"username");
    console.log(result);
}
getData();