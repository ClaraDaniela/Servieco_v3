const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('maquina', {
    codigo: {
      type: DataTypes.STRING(25),
      allowNull: false,
      primaryKey: true
    },
    nombre_equipo: {
      type: DataTypes.STRING(45),
      allowNull: false
    },
    descripcion: {
      type: DataTypes.STRING(225),
      allowNull: true
    },
    porta_pallets: {
      type: DataTypes.TINYINT,
      allowNull: true
    },
    escalera: {
      type: DataTypes.TINYINT,
      allowNull: true
    },
    transmision: {
      type: DataTypes.STRING(45),
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'maquina',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "codigo" },
        ]
      },
    ]
  });
};
