const express = require('express')
const router = express.Router()

//import model
const {Feedback} = require('../models');

//routers
router.post('/new',async (req,res) => {
    try {
        //add new training_session
        const feedback= req.body
        await Feedback.create(feedback);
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
        const listOfFeedback = await Feedback.findAll();
            res.status(200).json(listOfFeedback)
    
        } catch (error) {
        res.status(500).send({
            message:"an error occured while retrieving Feedback data",
            error,
        });
    }
});
router.get('/',async(req,res) => {
    try {
      //get the id
      const id = req.params.id;
      const {feedback_date,comments} = req.body
      //update to db
      const updateFeedback = await Feedback.update(
        {
           feedback_date: feedback_date,
           comments: comments,
        },
        {where: {id:id}}
      )
      console.log(updateFeedback)
      res.status(200).send({
        message:"Succesfully update"
      });

      //get all feedback per coach
      router.get("/coach/:id", async(req, res) => {
        const coachId = req.params.id;
        try{
            const feedbackList = await coachId.findAll({
                where: {    CoachId: coachI},
            });
            res.status(200).json(feedbackList);
        } catch (error) {
        }
        
      });

        } catch (error) {
        res.status(500).send({
            message:"an error occured while retrieving  feedback data",
            error,
        });
    }
});

module.export = router;
params.id