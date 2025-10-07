module.export = (sequelize, DataTypes) => {
const user = sequelize.define("performance",{
  
  notes: {
     type: DataTypes.STRING,
     allownull: false
  },

  attendance: {
      type: DataTypes.STRING,
      allownull: false
  },
     

});
    return performance
}