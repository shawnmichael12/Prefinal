module.exports = (sequelize, DataTypes) => {
const Player = sequelize.define("player",{
  
  name: {
     type: DataTypes.STRING,
     allownull: false
  },

  age: {
      type: DataTypes.STRING,
      allownull: false
  },
     
  position: {
    type: DataTypes.STRING,
    allownull: false
  },
  email: {
    type: DataTypes.STRING,
    allownull: false
  },

})

Player.associate = (models) => {
  coach.hasMany(models.Performance,{
    onDelete: "cascade"
  })
}
    return player
}