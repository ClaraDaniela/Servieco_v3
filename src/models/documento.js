const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('documento', {
    idDocumento: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    nombre: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    tipo: {
      type: DataTypes.STRING(45),
      allowNull: true
    },
    size: {
      type: DataTypes.BIGINT,
      allowNull: true
    },
    fecha_creacion: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    url: {
      type: DataTypes.STRING(2083),
      allowNull: true
    },
    descripcion: {
      type: DataTypes.STRING(45),
      allowNull: true
    },
    Cliente_codigo: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'generador',
        key: 'codigo'
      }
    }
  }, {
    sequelize,
    tableName: 'documento',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "idDocumento" },
        ]
      },
      {
        name: "fk_Documento_Cliente1_idx",
        using: "BTREE",
        fields: [
          { name: "Cliente_codigo" },
        ]
      },
    ]
  });
};
