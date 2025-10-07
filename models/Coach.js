module.exports = (sequelize, DataTypes) => {
const Coach = sequelize.define("Coach",{

  fullname: {
    type: DataTypes.STRING, 
    ALLOWNULL: false
  },

  expertise: {
     type: DataTypes.STRING,
     allownull: false
  },

  email: {
      type: DataTypes.STRING,
      allownull: false
  },
     

})

Coach.associate = (models) => {
  coach.hasMany(models.Training_session,{
  })
}
    return coach
}
