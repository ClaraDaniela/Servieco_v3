const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('email_contacto', {
    id_email_contacto: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    email: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    contacto_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'contacto',
        key: 'contactoId'
      }
    }
  }, {
    sequelize,
    tableName: 'email_contacto',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "id_email_contacto" },
        ]
      },
      {
        name: "fk_Email_contacto_Contacto1_idx",
        using: "BTREE",
        fields: [
          { name: "contacto_id" },
        ]
      },
    ]
  });
};
