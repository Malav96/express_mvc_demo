const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const User = require("./user");

const Comment = sequelize.define("Comment", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  
  content: {
    type: DataTypes.STRING(500),
    allowNull: false,
  },
  userId: {   // 👈 add this foreign key column
    type: DataTypes.INTEGER,
    allowNull: false,
  }
});

// Associations
User.hasMany(Comment, { foreignKey: "userId", as: "comments", onDelete: "CASCADE" });
Comment.belongsTo(User, { foreignKey: "userId", as: "user" });

module.exports = Comment;