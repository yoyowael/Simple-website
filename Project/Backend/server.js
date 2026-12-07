const bcrypt = require('bcryptjs');
const { neon } = require('@neondatabase/serverless');
require('dotenv').config();
const express = require('express');
const path = require('path');
const app = express();
const sql = neon(process.env.DATABASE_URL);
const port = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post("/signup", async (req, res) => {
    const {name, email, password} = req.body;
    if (password == null || password.length < 8){
        res.status(400).json({ message: "Password should be at least 8 characters long." });
        return;
    }
    if (email == null || email.length == 0){
        res.status(400).json({ message: "Email was not entered."});
        return;
    }
    if (name == null || name.length == 0){
        res.status(400).json({ message: "Name was not entered."});
        return;
    }
    
    console.log(name, email);
    try{
        const passwordHash = await bcrypt.hash(password, 10);
        await sql`INSERT INTO users (name, email, password_hash) VALUES (${name}, ${email}, ${passwordHash})`;
        res.status(201).json({ message: "Signup received." });
    }
    catch (err){
        if (err.code == '23505'){
            res.status(409).json({ message: "Email already registered" });
        }
        else{
            res.status(500).json({ message: "Something went wrong" });
        }
    }
});

if (require.main === module) {
    app.listen(port, () => {
        console.log(`Server running at http://localhost:${port}`);
    });
}
module.exports = app;
