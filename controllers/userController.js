import userModel from "../models/userModel";

export const registerUser =async(req, res) => {
    const {name, email, password} = await req.json();
}