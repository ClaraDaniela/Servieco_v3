const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('telefono_contacto', {
    id_telefono_contacto: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    num_telefono: {
      type: DataTypes.STRING(45),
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
    tableName: 'telefono_contacto',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "id_telefono_contacto" },
        ]
      },
      {
        name: "fk_Telefono_contacto_Contacto1_idx",
        using: "BTREE",
        fields: [
          { name: "contacto_id" },
        ]
      },
    ]
  });
};
