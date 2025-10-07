const express = require('express')
const router = express.Router()

//import model
const {Player} = require('../models');

//routers
router.post('/new',async (req,res) => {
    try {
        //add new training_session
        const player= req.body
        await Player.create(player);
        res.status(200).send({
            message:"Succesfuly created",
        });

    } catch (error) {
        res.status(500).send({
            message:"an error occured during adding new player",
            error,
    });
        
    }

});

router.get('/',async(req,res) => {
    try {
        const listOfPlayer = await Player.findAll();
            res.status(200).json(listOfPlayer)
    
        } catch (error) {
        res.status(500).send({
            message:"an error occured while retrieving player data",
            error,
        });
    }
});
router.get('/',async(req,res) => {
    try {
      //get the id
      const id = req.params.id;
      const {name,age,position,email} = req.body
      //update to db
      const updatePlayer= await Player.update(
        {
            name: name,
            age: age,
            position: position,
            email: email,
        },
        {where: {id:id}}
      )
      console.log(updatePlayer)
      res.status(200).send({
        message:"Succesfully update"
      });

        } catch (error) {
        res.status(500).send({
            message:"an error occured while retrieving player data",
            error,
        });
    }
});

module.export = router;
params.id