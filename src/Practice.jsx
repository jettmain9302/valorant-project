import { Card, Grid, Typography, Button, Box } from "@mui/material";
import { id } from "date-fns/locale";
import React from "react"

function Practice() {
    let fruits = [
        {title: 'Apple', id: 1},
        {title: 'Grapes', id: 2},
        {title: 'mango', id:3}
    ]


    const listItems = fruits.map(fruit => 
        <li key={id}>
            {fruit.title}
        </li>
    );


    return (
        <Card sx={{ marginTop: '50px', width: '100%', backgroundColor: 'white' }}>
            <ul>{listItems}</ul>
        </Card>
    )
}

export default Practice;