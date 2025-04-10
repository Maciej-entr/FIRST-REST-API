import {v4 as uuidv4} from 'uuid';
let users = [];
export const createUser = (req, res) => {
        const user = req.body;
        const userId = uuidv4();
        const userWithId = {...user, id: userId};
        users.push(userWithId);
        console.log(users);
        res.send(users);
    };
    export const getUsers = (req, res) => {
        console.log(users);
        res.send(users);
    };
    export const deleteUser = (req,res) => {
        const {id} = req.params;
        const userIndex = users.findIndex((user) => user.id === id);
        if (userIndex !== -1) {
            users.splice(userIndex, 1);
            res.send(`User with ${id} deleted`);
        } else {
            res.status(404).send('User not found');
        }
        console.log(users);
    };
    export const updateUser = 
    (req,res) => {
        const {id} = req.params;
        const {name,lastname, age} = req.body;
        const user = users.find((user) => user.id === id);
        
            if(name){
                user.name = name;
            }
            if(lastname){
                user.lastname = lastname;
            }
            if(age){
                user.age = age;
            }
            res.send(users);
            console.log(users);
        
    };
    export const getId = 
    (req, res) => {
        const {id} = req.params;
        const foundUser = users.find((user) => user.id === id);
        console.log(foundUser);
        res.send(foundUser);
    };



