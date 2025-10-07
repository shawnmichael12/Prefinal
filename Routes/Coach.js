const express = require('express')
const router = express.Router()

//import model
const { Coach} = require('../models');

//routers
router.post('/new',async (req,res) => {
    try {
        //add new coach
        const coach= req.body
        await Coach.create(coach);
        res.status(200).send({
            message:"Succesfuly created",
        });

    } catch (error) {
        res.status(500).send({
            message:"an error occured during adding new coach",
            error,
    });
        
    }

});

router.get('/',async(req,res) => {
    try {
        const listOfCoach = await Coach.findAll();
            res.status(200).json(listOfCoach)
    
        } catch (error) {
        res.status(500).send({
            message:"an error occured while retrieving coach data",
            error,
        });
    }
});
router.get('/',async(req,res) => {
    try {
      //get the id
      const id = req.params.id;
      const {fullname,expertise,email} = req.body
      //update to db
      const updateCoach = await Coach.update(
        {
            fullname: fullname,
            expertise: expertise,
            email: email,
            
        },
        {where: {id:id}}
      )
      console.log(updateCoach)
      res.status(200).send({
        message:"Succesfully update"
        
      });

        } catch (error) {
        res.status(500).send({
            message:"an error occured while retrieving coach data",
            error,
        });
    }
});

module.export = router;
params.id