module.export = (sequelize, DataTypes) => {
const user = sequelize.define("Feedback",{
  
  feedback_date: {
     type: DataTypes.STRING,
     allownull: false
  },

  comments: {
      type: DataTypes.STRING,
      allownull: false
  },
     

});
    return feedback
}