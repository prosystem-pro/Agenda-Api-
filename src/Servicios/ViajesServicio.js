const Sequelize = require('sequelize');
const BaseDatos = require('../BaseDatos/ConexionBaseDatos');
const { Op } = Sequelize;
const ModeloMantenimiento = require('../Modelos/Mantenimiento')(BaseDatos, Sequelize.DataTypes);
const Modelo = require('../Modelos/Viajes')(BaseDatos, Sequelize.DataTypes);
const { LanzarError } = require('../Utilidades/ErrorServicios');

const CodigoModelo = 'CodigoViaje';
const FechaModelo = 'FechaViaje';
const ClienteModelo = 'Cliente';

const Listado = async (CodigoUsuario) => {

    const registros = await Modelo.findAll({
        attributes: [
            'CodigoViaje',

            [
                Sequelize.literal(
                    "CONVERT(varchar(10), FechaViaje, 23)"
                ),
                'FechaViaje'
            ],

            'Cliente',
            'PrecioViaje',
            'PagoChofer',
            'PagoCombustible',
            'Imprevistos',
            'Estado',
            'DescripcionViaje',
            'CodigoUsuario' // 👈 recomendable incluirlo
        ],
        where: {
            CodigoUsuario, // 🔐 FILTRO PRINCIPAL
            Estado: {
                [Op.in]: [1, 2, 3]
            }
        },
        raw: true
    });

    return registros;
};

const ObtenerPorCodigo = async (Codigo) => {
    const Objeto = await Modelo.findOne({
        where: { [CodigoModelo]: Codigo }
    });

    if (!Objeto) LanzarError('Registro no encontrado', 404);
    return Objeto;
};

const Buscar = async (TipoBusqueda, ValorBusqueda) => {
    switch (parseInt(TipoBusqueda)) {
        case 1: // Buscar por cliente
            return await Modelo.findAll({
                where: {
                    [ClienteModelo]: { [Sequelize.Op.like]: `%${ValorBusqueda}%` },
                    Estado: [1, 2]
                }
            });

        case 2: // Ordenar por fecha
            return await Modelo.findAll({
                where: { Estado: [1, 2] },
                order: [[FechaModelo, 'DESC']]
            });

        default:
            LanzarError('Tipo de búsqueda inválido', 400);
    }
};

const Crear = async (Datos) => {
    return await Modelo.create(Datos);
};

const Editar = async (Codigo, Datos) => {
    const Objeto = await Modelo.findOne({
        where: { [CodigoModelo]: Codigo }
    });

    if (!Objeto) LanzarError('Registro no encontrado', 404);

    await Objeto.update(Datos);
    return Objeto;
};

const Eliminar = async (Codigo) => {
    const Objeto = await Modelo.findOne({
        where: { [CodigoModelo]: Codigo }
    });

    if (!Objeto) LanzarError('Registro no encontrado', 404);

    await Objeto.destroy();
    return Objeto;
};

const ListadoReporte = async (anio, mes, CodigoUsuario) => {

    const fechaInicio = new Date(anio, mes - 1, 1);
    const fechaFin = new Date(anio, mes, 0, 23, 59, 59);

    /* =========================
       VIAJES
    ========================= */

    const viajes = await Modelo.findAll({
        where: {
            CodigoUsuario, // 🔐 FILTRO CLAVE
            FechaViaje: {
                [Op.between]: [fechaInicio, fechaFin]
            },
            Estado: [1, 2, 3]
        },
        attributes: [
            [Sequelize.fn('SUM', Sequelize.col('PrecioViaje')), 'TotalViajes'],
            [Sequelize.fn('SUM', Sequelize.col('PagoChofer')), 'Chofer'],
            [Sequelize.fn('SUM', Sequelize.col('PagoCombustible')), 'Combustible'],
            [Sequelize.fn('SUM', Sequelize.col('Imprevistos')), 'ImprevistosViajes']
        ],
        raw: true
    });

    const totalViajes = Number(viajes[0]?.TotalViajes || 0);
    const chofer = Number(viajes[0]?.Chofer || 0);
    const combustible = Number(viajes[0]?.Combustible || 0);
    const imprevistosViajes = Number(viajes[0]?.ImprevistosViajes || 0);

    /* =========================
       MANTENIMIENTO
    ========================= */

    const mantenimiento = await ModeloMantenimiento.findAll({
        where: {
            CodigoUsuario, // 🔐 MISMO USUARIO
            FechaMantenimiento: {
                [Op.between]: [fechaInicio, fechaFin]
            },
            Estado: [1, 2]
        },
        attributes: [
            [Sequelize.fn('SUM', Sequelize.col('ManoObra')), 'Mecanico'],
            [Sequelize.fn('SUM', Sequelize.col('CostoRepuestos')), 'Repuestos'],
            [Sequelize.fn('SUM', Sequelize.col('Imprevistos')), 'ImprevistosMantenimiento']
        ],
        raw: true
    });

    const mecanico = Number(mantenimiento[0]?.Mecanico || 0);
    const repuestos = Number(mantenimiento[0]?.Repuestos || 0);
    const imprevistosMantenimiento = Number(mantenimiento[0]?.ImprevistosMantenimiento || 0);

    /* =========================
       GANANCIAS
    ========================= */

    const ganancias =
        totalViajes -
        (
            chofer +
            combustible +
            imprevistosViajes +
            mecanico +
            repuestos +
            imprevistosMantenimiento
        );

    return {
        TotalViajes: totalViajes,
        Chofer: chofer,
        Combustible: combustible,
        ImprevistosViajes: imprevistosViajes,
        Mecanico: mecanico,
        Repuestos: repuestos,
        ImprevistosMantenimiento: imprevistosMantenimiento,
        Ganancias: ganancias
    };
};

module.exports = {
    Listado,
    ObtenerPorCodigo,
    Buscar,
    Crear,
    Editar,
    Eliminar,
    ListadoReporte
};
