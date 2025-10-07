module.export = (sequelize, DataTypes) => {
const user = sequelize.define("Training session",{
  
  name: {
     type: DataTypes.STRING,
     allownull: false
  },

  session_date: {
      type: DataTypes.STRING,
      allownull: false
  },
     
  location: {
    type: DataTypes.STRING,
    allownull: false
  },
  focus_area: {
    type: DataTypes.STRING,
    allownull: false
  },

});
    return training_session
}