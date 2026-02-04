const express = require('express');
const app = express();
const bcrypt = require('bcrypt');

app.use(express.json());

const users = []

app.get('/users', (req, res) => {
    res.json(users)
});

app.post('/users',async (req, res) => {
    try {
        //const salt = await bcrypt.genSalt()
        const hashedPassword = await bcrypt.hash(req.body.password, 10)//bcrypt automatically generates a salt if not provided but you have to add "10" to the hash function which is the specified of salt rounds which is usually between 10-12 as a balance of security and performance
        console.log(hashedPassword)
        const user = {name: req.body.name, password: hashedPassword}
        users.push(user)
        res.status(201).json(user)
    } catch (error) {
        res.status(500).json({message: error.message})
    }
})

app.post('/users/login', async (req, res) => {
    const user = users.find(user => user.name === req.body.name)//find the user in the array of users by matching the name provided in the request body with the name of the user in the array
    if (user == null) {
        return res.status(400).send({message: 'Cannot find user'})
    }
    try {
        if (await bcrypt.compare(req.body.password, user.password)) {
            res.json({message: 'Success'})
        } else {
            res.status(400).send({message: 'Not allowed'})
        }
    } catch (error) {
        res.status(500).send({message: error.message})
    }
})

app.listen(3000)