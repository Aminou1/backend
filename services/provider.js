const {Sequelize, DataTypes} =require('sequelize')



const sequelize=new Sequelize("gestStock", "root", "", {
    host: "localhost",
    dialect: "mysql"
});



module.exports={sequelize, DataTypes};


