import User from "./usermodal.js";

export const getUsers = async () => {
    try{
    const users = await User.find();
    const usersConverted = users.map(user => user.toJSON());
    console.log(usersConverted);
    return usersConverted;
    }catch(error){
        console.log(error);
    }
}

export const createUser = async (user) => {
    return await User.create(user);
}

export const getUser = (id) => {
    return User.findOne ({id: id});
}