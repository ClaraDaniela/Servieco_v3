const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('tarifa', {
    id_tarifa: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    unidad: {
      type: DataTypes.STRING(50),
      allowNull: true
    },
    valor_unitario: {
      type: DataTypes.DECIMAL(10,2),
      allowNull: false
    },
    fecha_vigencia: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    Contrato_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'contrato',
        key: 'id_contrato'
      }
    }
  }, {
    sequelize,
    tableName: 'tarifa',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "id_tarifa" },
        ]
      },
      {
        name: "fk_Tarifa_Contrato1_idx",
        using: "BTREE",
        fields: [
          { name: "Contrato_id" },
        ]
      },
    ]
  });
};
