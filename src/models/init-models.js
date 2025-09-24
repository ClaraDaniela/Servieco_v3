var DataTypes = require("sequelize").DataTypes;
var _categoria_servicio = require("./categoria_servicio");
var _contacto = require("./contacto");
var _contrato = require("./contrato");
var _contrato_maquina = require("./contrato_maquina");
var _contrato_personal = require("./contrato_personal");
var _contrato_servicio = require("./contrato_servicio");
var _detalle_viaje = require("./detalle_viaje");
var _detallematerial = require("./detallematerial");
var _direccion = require("./direccion");
var _documento = require("./documento");
var _email_contacto = require("./email_contacto");
var _enganche = require("./enganche");
var _generador = require("./generador");
var _generador_tratador_km = require("./generador_tratador_km");
var _ingreso_materiales = require("./ingreso_materiales");
var _manifiesto = require("./manifiesto");
var _maquina = require("./maquina");
var _material = require("./material");
var _material_manifiesto = require("./material_manifiesto");
var _moneda = require("./moneda");
var _personal = require("./personal");
var _planta = require("./planta");
var _servicio = require("./servicio");
var _tarifa = require("./tarifa");
var _tarifa_servicio = require("./tarifa_servicio");
var _telefono_contacto = require("./telefono_contacto");
var _tipo_contacto = require("./tipo_contacto");
var _tipo_personal = require("./tipo_personal");
var _tipo_servicio = require("./tipo_servicio");
var _tratador = require("./tratador");
var _turno = require("./turno");
var _vehiculo = require("./vehiculo");
var _vehiculo_enganche = require("./vehiculo_enganche");
var _viaje = require("./viaje");

function initModels(sequelize) {
  var categoria_servicio = _categoria_servicio(sequelize, DataTypes);
  var contacto = _contacto(sequelize, DataTypes);
  var contrato = _contrato(sequelize, DataTypes);
  var contrato_maquina = _contrato_maquina(sequelize, DataTypes);
  var contrato_personal = _contrato_personal(sequelize, DataTypes);
  var contrato_servicio = _contrato_servicio(sequelize, DataTypes);
  var detalle_viaje = _detalle_viaje(sequelize, DataTypes);
  var detallematerial = _detallematerial(sequelize, DataTypes);
  var direccion = _direccion(sequelize, DataTypes);
  var documento = _documento(sequelize, DataTypes);
  var email_contacto = _email_contacto(sequelize, DataTypes);
  var enganche = _enganche(sequelize, DataTypes);
  var generador = _generador(sequelize, DataTypes);
  var generador_tratador_km = _generador_tratador_km(sequelize, DataTypes);
  var ingreso_materiales = _ingreso_materiales(sequelize, DataTypes);
  var manifiesto = _manifiesto(sequelize, DataTypes);
  var maquina = _maquina(sequelize, DataTypes);
  var material = _material(sequelize, DataTypes);
  var material_manifiesto = _material_manifiesto(sequelize, DataTypes);
  var moneda = _moneda(sequelize, DataTypes);
  var personal = _personal(sequelize, DataTypes);
  var planta = _planta(sequelize, DataTypes);
  var servicio = _servicio(sequelize, DataTypes);
  var tarifa = _tarifa(sequelize, DataTypes);
  var tarifa_servicio = _tarifa_servicio(sequelize, DataTypes);
  var telefono_contacto = _telefono_contacto(sequelize, DataTypes);
  var tipo_contacto = _tipo_contacto(sequelize, DataTypes);
  var tipo_personal = _tipo_personal(sequelize, DataTypes);
  var tipo_servicio = _tipo_servicio(sequelize, DataTypes);
  var tratador = _tratador(sequelize, DataTypes);
  var turno = _turno(sequelize, DataTypes);
  var vehiculo = _vehiculo(sequelize, DataTypes);
  var vehiculo_enganche = _vehiculo_enganche(sequelize, DataTypes);
  var viaje = _viaje(sequelize, DataTypes);

  contrato.belongsToMany(maquina, { as: 'Maquina_codigo_maquinas', through: contrato_maquina, foreignKey: "Contrato_id", otherKey: "Maquina_codigo" });
  contrato.belongsToMany(personal, { as: 'Personal_id_personals', through: contrato_personal, foreignKey: "Contrato_id", otherKey: "Personal_id" });
  contrato.belongsToMany(servicio, { as: 'Servicio_codigo_servicios', through: contrato_servicio, foreignKey: "Contrato_id", otherKey: "Servicio_codigo" });
  enganche.belongsToMany(vehiculo, { as: 'Vehiculo_patente_vehiculos', through: vehiculo_enganche, foreignKey: "Enganche_id", otherKey: "Vehiculo_patente" });
  generador.belongsToMany(tratador, { as: 'Tratador_id_tratadors', through: generador_tratador_km, foreignKey: "Generador_codigo", otherKey: "Tratador_id" });
  manifiesto.belongsToMany(material, { as: 'Material_id_materials', through: material_manifiesto, foreignKey: "Manifiesto_id", otherKey: "Material_id" });
  maquina.belongsToMany(contrato, { as: 'Contrato_id_contratos', through: contrato_maquina, foreignKey: "Maquina_codigo", otherKey: "Contrato_id" });
  material.belongsToMany(manifiesto, { as: 'Manifiesto_id_manifiestos', through: material_manifiesto, foreignKey: "Material_id", otherKey: "Manifiesto_id" });
  personal.belongsToMany(contrato, { as: 'Contrato_id_contrato_contrato_personals', through: contrato_personal, foreignKey: "Personal_id", otherKey: "Contrato_id" });
  servicio.belongsToMany(contrato, { as: 'Contrato_id_contrato_contrato_servicios', through: contrato_servicio, foreignKey: "Servicio_codigo", otherKey: "Contrato_id" });
  servicio.belongsToMany(tarifa, { as: 'Tarifa_id_tarifa_tarifas', through: tarifa_servicio, foreignKey: "Servicio_codigo", otherKey: "Tarifa_id_tarifa" });
  tarifa.belongsToMany(servicio, { as: 'Servicio_codigo_servicio_tarifa_servicios', through: tarifa_servicio, foreignKey: "Tarifa_id_tarifa", otherKey: "Servicio_codigo" });
  tratador.belongsToMany(generador, { as: 'Generador_codigo_generadors', through: generador_tratador_km, foreignKey: "Tratador_id", otherKey: "Generador_codigo" });
  vehiculo.belongsToMany(enganche, { as: 'Enganche_id_enganches', through: vehiculo_enganche, foreignKey: "Vehiculo_patente", otherKey: "Enganche_id" });
  servicio.belongsTo(categoria_servicio, { as: "categorium", foreignKey: "categoria_id"});
  categoria_servicio.hasMany(servicio, { as: "servicios", foreignKey: "categoria_id"});
  email_contacto.belongsTo(contacto, { as: "contacto", foreignKey: "contacto_id"});
  contacto.hasMany(email_contacto, { as: "email_contactos", foreignKey: "contacto_id"});
  telefono_contacto.belongsTo(contacto, { as: "contacto", foreignKey: "contacto_id"});
  contacto.hasMany(telefono_contacto, { as: "telefono_contactos", foreignKey: "contacto_id"});
  contrato_maquina.belongsTo(contrato, { as: "Contrato", foreignKey: "Contrato_id"});
  contrato.hasMany(contrato_maquina, { as: "contrato_maquinas", foreignKey: "Contrato_id"});
  contrato_personal.belongsTo(contrato, { as: "Contrato", foreignKey: "Contrato_id"});
  contrato.hasMany(contrato_personal, { as: "contrato_personals", foreignKey: "Contrato_id"});
  contrato_servicio.belongsTo(contrato, { as: "Contrato", foreignKey: "Contrato_id"});
  contrato.hasMany(contrato_servicio, { as: "contrato_servicios", foreignKey: "Contrato_id"});
  tarifa.belongsTo(contrato, { as: "Contrato", foreignKey: "Contrato_id"});
  contrato.hasMany(tarifa, { as: "tarifas", foreignKey: "Contrato_id"});
  turno.belongsTo(contrato, { as: "id_contrato_contrato", foreignKey: "id_contrato"});
  contrato.hasMany(turno, { as: "turnos", foreignKey: "id_contrato"});
  generador.belongsTo(direccion, { as: "direccion_fiscal", foreignKey: "direccion_fiscal_id"});
  direccion.hasMany(generador, { as: "generadors", foreignKey: "direccion_fiscal_id"});
  planta.belongsTo(direccion, { as: "Direccion", foreignKey: "Direccion_id"});
  direccion.hasMany(planta, { as: "planta", foreignKey: "Direccion_id"});
  tratador.belongsTo(direccion, { as: "Direccion", foreignKey: "Direccion_id"});
  direccion.hasMany(tratador, { as: "tratadors", foreignKey: "Direccion_id"});
  vehiculo_enganche.belongsTo(enganche, { as: "Enganche", foreignKey: "Enganche_id"});
  enganche.hasMany(vehiculo_enganche, { as: "vehiculo_enganches", foreignKey: "Enganche_id"});
  documento.belongsTo(generador, { as: "Cliente_codigo_generador", foreignKey: "Cliente_codigo"});
  generador.hasMany(documento, { as: "documentos", foreignKey: "Cliente_codigo"});
  generador_tratador_km.belongsTo(generador, { as: "Generador_codigo_generador", foreignKey: "Generador_codigo"});
  generador.hasMany(generador_tratador_km, { as: "generador_tratador_kms", foreignKey: "Generador_codigo"});
  planta.belongsTo(generador, { as: "id_cliente_generador", foreignKey: "id_cliente"});
  generador.hasMany(planta, { as: "planta", foreignKey: "id_cliente"});
  material_manifiesto.belongsTo(manifiesto, { as: "Manifiesto", foreignKey: "Manifiesto_id"});
  manifiesto.hasMany(material_manifiesto, { as: "material_manifiestos", foreignKey: "Manifiesto_id"});
  contrato_maquina.belongsTo(maquina, { as: "Maquina_codigo_maquina", foreignKey: "Maquina_codigo"});
  maquina.hasMany(contrato_maquina, { as: "contrato_maquinas", foreignKey: "Maquina_codigo"});
  detallematerial.belongsTo(material, { as: "Material", foreignKey: "Material_id"});
  material.hasMany(detallematerial, { as: "detallematerials", foreignKey: "Material_id"});
  material_manifiesto.belongsTo(material, { as: "Material", foreignKey: "Material_id"});
  material.hasMany(material_manifiesto, { as: "material_manifiestos", foreignKey: "Material_id"});
  generador.belongsTo(moneda, { as: "moneda", foreignKey: "moneda_id"});
  moneda.hasMany(generador, { as: "generadors", foreignKey: "moneda_id"});
  contrato_personal.belongsTo(personal, { as: "Personal", foreignKey: "Personal_id"});
  personal.hasMany(contrato_personal, { as: "contrato_personals", foreignKey: "Personal_id"});
  ingreso_materiales.belongsTo(personal, { as: "responsable_personal", foreignKey: "responsable"});
  personal.hasMany(ingreso_materiales, { as: "ingreso_materiales", foreignKey: "responsable"});
  turno.belongsTo(personal, { as: "id_personal_personal", foreignKey: "id_personal"});
  personal.hasMany(turno, { as: "turnos", foreignKey: "id_personal"});
  viaje.belongsTo(personal, { as: "Personal", foreignKey: "Personal_id"});
  personal.hasMany(viaje, { as: "viajes", foreignKey: "Personal_id"});
  contacto.belongsTo(planta, { as: "id_planta_plantum", foreignKey: "id_planta"});
  planta.hasMany(contacto, { as: "contactos", foreignKey: "id_planta"});
  contrato.belongsTo(planta, { as: "id_planta_plantum", foreignKey: "id_planta"});
  planta.hasMany(contrato, { as: "contratos", foreignKey: "id_planta"});
  viaje.belongsTo(planta, { as: "Plantum", foreignKey: "Planta_id"});
  planta.hasMany(viaje, { as: "viajes", foreignKey: "Planta_id"});
  contrato_servicio.belongsTo(servicio, { as: "Servicio_codigo_servicio", foreignKey: "Servicio_codigo"});
  servicio.hasMany(contrato_servicio, { as: "contrato_servicios", foreignKey: "Servicio_codigo"});
  tarifa_servicio.belongsTo(servicio, { as: "Servicio_codigo_servicio", foreignKey: "Servicio_codigo"});
  servicio.hasMany(tarifa_servicio, { as: "tarifa_servicios", foreignKey: "Servicio_codigo"});
  viaje.belongsTo(servicio, { as: "Servicio_codigo_servicio", foreignKey: "Servicio_codigo"});
  servicio.hasMany(viaje, { as: "viajes", foreignKey: "Servicio_codigo"});
  tarifa_servicio.belongsTo(tarifa, { as: "Tarifa_id_tarifa_tarifa", foreignKey: "Tarifa_id_tarifa"});
  tarifa.hasMany(tarifa_servicio, { as: "tarifa_servicios", foreignKey: "Tarifa_id_tarifa"});
  contacto.belongsTo(tipo_contacto, { as: "id_tipo_contacto_tipo_contacto", foreignKey: "id_tipo_contacto"});
  tipo_contacto.hasMany(contacto, { as: "contactos", foreignKey: "id_tipo_contacto"});
  personal.belongsTo(tipo_personal, { as: "id_tipo_personal_tipo_personal", foreignKey: "id_tipo_personal"});
  tipo_personal.hasMany(personal, { as: "personals", foreignKey: "id_tipo_personal"});
  servicio.belongsTo(tipo_servicio, { as: "tipo_servicio", foreignKey: "tipo_servicio_id"});
  tipo_servicio.hasMany(servicio, { as: "servicios", foreignKey: "tipo_servicio_id"});
  generador_tratador_km.belongsTo(tratador, { as: "Tratador", foreignKey: "Tratador_id"});
  tratador.hasMany(generador_tratador_km, { as: "generador_tratador_kms", foreignKey: "Tratador_id"});
  viaje.belongsTo(tratador, { as: "Tratador", foreignKey: "Tratador_id"});
  tratador.hasMany(viaje, { as: "viajes", foreignKey: "Tratador_id"});
  vehiculo_enganche.belongsTo(vehiculo, { as: "Vehiculo_patente_vehiculo", foreignKey: "Vehiculo_patente"});
  vehiculo.hasMany(vehiculo_enganche, { as: "vehiculo_enganches", foreignKey: "Vehiculo_patente"});
  viaje.belongsTo(vehiculo, { as: "Vehiculo_patente_vehiculo", foreignKey: "Vehiculo_patente"});
  vehiculo.hasMany(viaje, { as: "viajes", foreignKey: "Vehiculo_patente"});
  detalle_viaje.belongsTo(viaje, { as: "Viaje", foreignKey: "Viaje_id"});
  viaje.hasMany(detalle_viaje, { as: "detalle_viajes", foreignKey: "Viaje_id"});
  ingreso_materiales.belongsTo(viaje, { as: "Viaje", foreignKey: "Viaje_id"});
  viaje.hasMany(ingreso_materiales, { as: "ingreso_materiales", foreignKey: "Viaje_id"});
  manifiesto.belongsTo(viaje, { as: "Viaje", foreignKey: "Viaje_id"});
  viaje.hasMany(manifiesto, { as: "manifiestos", foreignKey: "Viaje_id"});
  material.belongsTo(viaje, { as: "Viaje", foreignKey: "Viaje_id"});
  viaje.hasMany(material, { as: "materials", foreignKey: "Viaje_id"});

  return {
    categoria_servicio,
    contacto,
    contrato,
    contrato_maquina,
    contrato_personal,
    contrato_servicio,
    detalle_viaje,
    detallematerial,
    direccion,
    documento,
    email_contacto,
    enganche,
    generador,
    generador_tratador_km,
    ingreso_materiales,
    manifiesto,
    maquina,
    material,
    material_manifiesto,
    moneda,
    personal,
    planta,
    servicio,
    tarifa,
    tarifa_servicio,
    telefono_contacto,
    tipo_contacto,
    tipo_personal,
    tipo_servicio,
    tratador,
    turno,
    vehiculo,
    vehiculo_enganche,
    viaje,
  };
}
module.exports = initModels;
module.exports.initModels = initModels;
module.exports.default = initModels;
