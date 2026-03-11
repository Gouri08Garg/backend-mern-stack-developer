import { User } from "../../model/user-schema/user-model.js";

const GetAllUsers = async(req, res) => {
    try {
        // const searchData = req.query.search;
        // console.log (req.query); 
        const allUsers = await User.find();
        //     $or:[
        //         {
        //             name:{
        //                 $regex: searchData,
        //                 $options: "i",
        //             }
        //         },
        //         {
        //             email: {
        //                 $regex: searchData,
        //                 $options: "i",
        //             }
        //         },
        //     ]
        // });
        // const allUsers = await User.aggregate([
        //    {$match: 
        //        {name: { 
        //            $regex: searchData,
        //            $options: "i"
        //            }
        //         }
        //     }
        // ]);
        if (allUsers.length === 0){
            return res.send("no user found.").json();
        }
        // return res.send({Users: allUsers, totalUsers : allUsers.length}).json();
        return res.status(200).json(
            { users:allUsers, message: "users found successfully", status: 200}
        );
    } catch (error) {
        return res.send({
            error: "something wemt wrong! please try again."
        }).json();    
    }
};
export default GetAllUsers;