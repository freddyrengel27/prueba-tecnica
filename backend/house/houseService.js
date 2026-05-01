import validator from 'validator';
import { House } from '../models/house.js';
import { User } from '../models/user.js';
import { Status } from '../models/status.js';
import { literal, Op, or } from 'sequelize';
import validatorHandler from '../validatorHandler/validatorHandler.js';
import AppError from '../error/AppError.js';

const houseService = {
	async create({address, price, status}, id) {

		const validations = validatorHandler({
			address: {
				v: validator.isLength(address || '', { min: 5, max: 150 }),
				message: 'El campo dirección debe tener entre 5 y 150 caracteres'
			},
			price: {
				v: validator.isInt(price ? price.toString() : '', { min: 0 }),
				message: 'El campo precio debe ser un número positivo'
			},
			status: {
				v: validator.isInt(status ? status.toString() : '', { min: 1 }),
				message: 'El campo estado debe ser un número entero positivo'
			}
		});
		if(validations) throw new AppError('Validation error', 400, validations, 'VALIDATION_ERROR');

		const house = await House.create({
			address: address,
			price: price,
			status_id: status,
			seller_id: id
		});
		return house;
	},

	async list(id, { status, address, filterByUser }) {

		const where = {};

		if (status != 0) where.status_id = status;
		if (address != "") where.address = { [Op.like]: `%${address}%` };
		if (filterByUser == "true") where.seller_id = id;
		const houses = await House.findAll({
			where,
			attributes: {
			include: [
				[
				literal(`"seller_id" = ${id}`),'isOwner' 
				]
			]
			},
			include: [
				{ model: User, attributes: ['id', 'names', 'email'] },
				{ model: Status, attributes: ['id', 'name'] }
			],
			order: [['createdAt', 'DESC']]
		});
		return houses;
	},

	async getById(id) {
		const house = await House.findByPk(id, {
			include: [
				{ model: User, attributes: ['id', 'names', 'email'] },
				{ model: Status, attributes: ['id', 'name'] }
			]
		});
		if (!house) throw new AppError('House not found', 404, null, 'NOT_FOUND');
		return house;
	},

	async update(id, changes, userId) {

		const validations = validatorHandler({
			address: {
				v: validator.isLength(changes.address || '', { min: 5, max: 150 }),
				message: 'El campo dirección debe tener entre 5 y 150 caracteres'
			},
			price: {
				v: validator.isInt(changes.price ? changes.price.toString() : '', { min: 0 }),
				message: 'El campo precio debe ser un número positivo'
			},
			status: {
				v: validator.isInt(changes.status ? changes.status.toString() : '', { min: 1 }),
				message: 'El campo estado debe ser un número entero positivo'
			}
		});

		if(validations) throw new AppError('Validation error', 400, validations, 'VALIDATION_ERROR');

		const house = await House.findByPk(id);


		if (!house) throw new AppError('House not found', 404, null, 'NOT_FOUND');
		if (house.seller_id !== userId) throw new AppError('No tienes permiso para actualizar esta casa', 403, null, 'UNAUTHORIZED');

		await house.update(changes);
		return house;
	},

	async remove(id, userId) {
		const house = await House.findByPk(id);
		if (!house) throw new AppError('House not found', 404, null, 'NOT_FOUND');
		if (house.seller_id !== userId) throw new AppError('No tienes permiso para eliminar esta casa', 403, null, 'UNAUTHORIZED');
		await house.destroy();
		return { success: true };
	},

	async listStatus() {
		const status = await Status.findAll();
		return status;
	},
};

export default houseService;