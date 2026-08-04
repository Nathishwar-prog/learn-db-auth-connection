const express = require('express');
const pool = require('../config/db')

const getTodo = async (req,res)=>{
    try{
        const result = await pool.query(
            'SELECT * FROM todos ORDER BY id'
        )

        res.json(result.rows);
    }
    catch(err){
        res.status(500).json({
            message : err.message}
        )
    }
}

const postTodo = async ( req,res) =>{
    try {
        const { title } = req.body;
        const result = await pool.query(
            'INSERT INTO todos(title) VALUES($1) RETURNING * ',
            [title]
        )

        res.status(201).json(result.rows[0]);
    }
    
    catch(err){
        res.status(500).json({
            message : err.message}
        )
    }
}


const updateTodo = async (req,res)=>{
    try{
        const { id } = req.params;
        const { completed } = req.body;

        const result = await pool.query(
            `UPDATE todos
            SET completed = $1
            WHERE id = $2
            RETURNING * `,
            [completed,id]
        )

        res.status(200).json(result.rows[0]);
    }
    
    catch(err){
        res.status(500).json({
            message : err.message}
        )
    }
}


const deleteTodo = async (req,res)=>{
    try{
        const { id } = req.params;

        const result = await pool.query(
            'DELETE FROM todos WHERE id = $1',[id]
        )

        res.status(200).json({
            message:'Todo Deleted'
        })
    }
    catch(err){
        res.status(500).json({
            message : err.message}
        )
    }

}


module.exports = {
    getTodo,
    postTodo,
    updateTodo,
    deleteTodo
}