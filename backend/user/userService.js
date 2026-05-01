import validator from 'validator';
import { User } from '../models/user.js';
import jwtService from '../service/jwtService.js';
import hashingService from '../service/hashingService.js';
import { literal } from 'sequelize';
import validatorHandler from '../validatorHandler/validatorHandler.js';
import AppError from '../error/AppError.js';

const userService = {

	async register({ names, email, password }) {

		const validations = validatorHandler({
			names: {
				v: validator.isLength(names || '', { min: 5, max: 100 }) && validator.isAlpha(names.replace(/\s/g, '')),
				message: 'El campo nombre debe tener entre 5 y 100 caracteres y solo contener letras y espacios'
			},
			email: {
				v: validator.isEmail(email || ''),
				message: 'El campo email debe ser un correo electrónico válido'
			},
			password: {
				v: validator.isLength(password || '', { min: 8, max: 100 }),
				message: 'El campo contraseña debe tener entre 8 y 100 caracteres'
			}
		});
		if(validations) throw new AppError('Validation error', 400, validations, 'VALIDATION_ERROR');


		const existing = await User.findOne({ where: { email, isActive: true } });
		if (existing) throw new AppError('El correo electrónico ya está registrado', 400, null, 'VALIDATION_ERROR');

		const hash = await hashingService.encode(password);
		const user = await User.create({ names, email, password: hash });
		const data = user.toJSON();
		delete data.password;
		return data;
	},

	async login({ email, password }) {

		const validations = validatorHandler({
			email: {
				v: validator.isEmail(email || ''),
				message: 'El campo email debe ser un correo electrónico válido'
			},
			password: {
				v: validator.isLength(password || '', { min: 8, max: 100 }),
				message: 'El campo contraseña debe tener entre 8 y 100 caracteres'
			}
		});
		if(validations) throw new AppError('Validation error', 400, validations, 'VALIDATION_ERROR');

		const user = await User.findOne({ where: { email, isActive: true } });
		if (!user) throw new AppError('Credenciales inválidas', 400, null, 'VALIDATION_ERROR');

		const match = await hashingService.compare(password, user.password);
		if (!match) throw new AppError('Credenciales inválidas', 400, null, 'VALIDATION_ERROR');

		const payload = { id: user.id, email: user.email };
		const token = jwtService.generateToken(payload);

		return token;
	},

	async list() {
		const users = await User.findAll({ 
			where: { isActive: true }, 
			attributes: { exclude: ['password'] },
			order: [['createdAt', 'DESC']]
		});
		return users;
	},

	async getById(id) {
		const user = await User.findOne({ 
			where: { id, isActive: true }, 
			attributes: { 
				exclude: ['password'],
				include: [
					[literal(`(SELECT COUNT(*) FROM houses WHERE houses.seller_id = users.id)`), 'houseCount'],
					[literal(`(SELECT COUNT(*) FROM houses WHERE houses.seller_id = users.id AND houses.status_id = 1)`), 'activeHouseCount'],
					[literal(`(SELECT COUNT(*) FROM houses WHERE houses.seller_id = users.id AND houses.status_id = 2)`), 'soldHouseCount']
				]
			} 
		});
		if (!user) throw new AppError('Usuario no encontrado', 404, null, 'NOT_FOUND');
		return user;
	},

	async update(id, changes) {
		const user = await User.findByPk(id);
		if (!user) throw new AppError('Usuario no encontrado', 404, null, 'NOT_FOUND');

		if (changes.password) {
			changes.password = await hashingService.encode(changes.password);
		}

		await user.update(changes);
		const data = user.toJSON();
		delete data.password;
		return data;
	},

	async remove(id) {
		const user = await User.findByPk(id);
		if (!user) throw new AppError('Usuario no encontrado', 404, null, 'NOT_FOUND');
		await user.update({isActive: false}, { where: { id } });
		return { success: true };
	}
};

export default userService;