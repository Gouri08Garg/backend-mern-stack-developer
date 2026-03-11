import { User } from "../../model/user-schema/user-model.js";

const SingUp = async(req, res)=>{
try {
    const userInfo = req.body;
    if(!userInfo.email || !userInfo.name || !userInfo.password){
      return res.status(409).json({
      error: "Please Provide Complete User Data."
    });
    }
    const existingUser = await User.findOne({email: userInfo.email});
    if (existingUser){
      return res.status(409).json({
        message: "This email already exist with a UserName ."
      });
    } 
    const user = new User(userInfo);
    await user.save()
    return res.status(200).send({ User: user, status: 200});
  } catch (error) {
      return res.send({
          error: "Internal Server error."
        }).json();
  }
};
export default SingUp;