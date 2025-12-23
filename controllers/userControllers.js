import User from "../models/user.model.js";
import redisClient from "../config/redis.js";
import { validateUserPayload } from "../utils/userValidator.js";

const getAllUsers = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 5;
        const skip = (page - 1) * limit;

        const users = await User.find()
            .skip(skip)
            .limit(limit)
            .sort({_id : 1});
        
        const totalUsers = await User.countDocuments();
        const totalPages = Math.ceil(totalUsers / limit);

        if(page > totalPages && totalPages !== 0){
            return res.status(400).json({
                message : "Page number exceeds the available pages",
                totalPages,
            })
        }

        res.status(200).json({
            page,
            limit,
            totalUsers,
            totalPages,
            data : users
        })
    } catch (error) {
        return res.status(500).json({message : error.message});
    }
}
const getUser = async (req, res) => {
    try {
        const id = req.params.id;

        const cacheKey = `user:${id}`;
        const cacheUser = await redisClient.get(cacheKey);
        if(cacheUser){
            return res.status(200).json({
                message : "Data from cache",
                data : JSON.parse(cacheUser)
            })
        }

        const user = await User.findById(id);

        if(!user){
            return res.status(400).json({
                message : "Not Found the user with the Id"
            })
        }

        await redisClient.set(cacheKey, JSON.stringify(user), {
            EX : 3600
        });
        return res.status(200).json({
            message : "Data from the db",
            data : user
        })

    } catch (error) {
        return res.status(500).json({message : error.message});
    }
}

const createUser = async (req, res) => {
    try {
        const newUser = req.body;
        await User.create(newUser);

        return res.status(201).json({
            messgae : "New user created : ",
            data : newUser
        })
    } catch (error) {
        return res.status(500).json({message : error.message});
    }
}

const updateUser = async (req, res) => {
    try {
        const id = req.params.id;
        
        const cacheKey = `user:${id}`;
        const updateUser = await User.findByIdAndUpdate(
            id,
            req.body,
            {new : true}
        );

        if(!updateUser){
            return res.status(404).json({
                message : "User not Found"
            })
        }
        await redisClient.del(cacheKey);

        return res.status(200).json({
            message : "User updated successfully",
            data : updateUser
        });
    } catch (error) {
        return res.status(400).json({message : error.message});
    }
}

const deleteUser = async (req, res) => {
    try {
        const id = req.params.id;
        const cacheKey = `user:${id}`;

        const user = await User.findByIdAndDelete(id);
        if(!user){
            return res.status(404).json({
                message : "User not Found"
            })
        }
        await redisClient.del(cacheKey);
        return res.status(200).json({
            messgae : "User Deleted Succesfully"
        })
    } catch (error) {
        return res.status(500).json({message : error.message});
    }
}

const bulkCreateUser = async (req, res) => {
    try {
        const users = req.body;

        if(users.length === 0){
            return res.status(400).json({
                message : "Empty Payload"
            })
        }

        const validationErrors = [];
        for(let i = 0; i < users.length; i++){
            try {
                await validateUserPayload(users[i]);
            } catch (error) {
                validationErrors.push({
                    index : i,
                    errors : Object.values(error.errors).map(e => e.message)
                })
            }
        }

        if(validationErrors.length > 0){
            return res.status(400).json({
                message : "validation failed",
                errors : validationErrors,
            })
        }

        const result = await User.insertMany(users, {ordered : false});

        return res.status(201).json({
            message : "Users created Successfully",
            count : result.length,
            data : result
        })

    } catch (error) {
        return res.status(500).json({message : error.message});
    }
}

const bulkUpdateUser = async (req, res) => {
    try {
        const users = req.body;
        if(users.length === 0){
             return res.status(400).json({
                message : "Empty Payload"
            })
        }
        console.log(users);
        const operations = [];
        const validationErrors = [];

        for(let i = 0; i < users.length; i++){
            const {_id, name, email} = users[i];

            if(!_id){
                validationErrors.push({
                    index : i,
                    errors : ["_id is required"]
                })
                continue;
            }

            try {
                await validateUserPayload({name, email})
            } catch (error) {
                validationErrors.push({
                    index : i,
                    errors : Object.values(error.errors).map(e => e.message)
                })
                continue;
            }
            operations.push({
                updateOne : {
                    filter : { _id },
                    update : {
                        $set : { name, email },
                    },
                    upsert : true,
                },
            }); 
        }
        if(validationErrors.length > 0){
            return res.json(400).json({
                message : "Validation Failed",
                errors : validationErrors
            })
        }

        const result = await User.bulkWrite(operations);

        return res.json({
            message : "Users updated successfully",
            matched : result.matchedCount,
            modified : result.modifiedCount,
        })
    } catch (error) {
        return res.status(500).json({message : error.message});
    }
} 



export {
    getAllUsers,
    getUser,
    createUser,
    updateUser,
    deleteUser,
    bulkCreateUser,
    bulkUpdateUser,
}