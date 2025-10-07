const express = require('express')
const router = express.Router()

//import model
const {Performance} = require('../models');

//routers
router.post('/new',async (req,res) => {
    try {
        //add new training_session
        const performance= req.body
        await Performance.create(performance);
        res.status(200).send({
            message:"Succesfuly created",
        });

    } catch (error) {
        res.status(500).send({
            message:"an error occured during adding new performance",
            error,
    });
        
    }

});

router.get('/',async(req,res) => {
    try {
        const listOPerformance = await Performance.findAll();
            res.status(200).json(listOPerformance)
    
        } catch (error) {
        res.status(500).send({
            message:"an error occured while retrieving Performance",
            error,
        });
    }
});
router.get('/',async(req,res) => {
    try {
      //get the id
      const id = req.params.id;
      const {notes,attendance} = req.body
      //update to db
      const updatePerformance = await Performance.update(
        {
           notes: notes,
           attendance: attendance,
        },
        {where: {id:id}}
      )
      console.log(updatePerformance)
      res.status(200).send({
        message:"Succesfully update"
      });

        } catch (error) {
        res.status(500).send({
            message:"an error occured while retrieving performance",
            error,
        });
    }
});

module.export = router;
params.id