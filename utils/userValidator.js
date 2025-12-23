import User from "../models/user.model.js";

export const validateUserPayload = async (payload) => {
    const validDoc = new User(payload);
    await validDoc.validate();
}