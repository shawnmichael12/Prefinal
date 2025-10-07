const express = require('express')
const router = express.Router()

//import model
const { Training_session} = require('../models');

//routers
router.post('/new',async (req,res) => {
    try {
        //add new training_session
        const training_session= req.body
        await Training_session.create(training_session);
        res.status(200).send({
            message:"Succesfuly created",
        });

    } catch (error) {
        res.status(500).send({
            message:"an error occured during adding new training_session",
            error,
    });
        
    }

});

router.get('/',async(req,res) => {
    try {
        const listOfTraining_session = await Training_session.findAll();
            res.status(200).json(listOfTraining_session)
    
        } catch (error) {
        res.status(500).send({
            message:"an error occured while retrieving training_session data",
            error,
        });
    }
});
router.get('/',async(req,res) => {
    try {
      //get the id
      const id = req.params.id;
      const {name,session_date,location,focus_area} = req.body
      //update to db
      const updateTraining_session = await Training_session.update(
        {
            name: name,
            session_date: session_date,
            location: location,
            focus_area: focus_area,
        },
        {where: {id:id}}
      )
      console.log(updateTraining_session)
      res.status(200).send({
        message:"Succesfully update"
      });

        } catch (error) {
        res.status(500).send({
            message:"an error occured while retrieving training_session data",
            error,
        });
    }
});

module.export = router;
params.id