import errorHandler from '../error/errorHandler.js';
import userService from './userService.js';

const userController = {
	async register(req, res, next) {
		try {
			const data = await userService.register(req.body);
			return res.status(201).json(data);
		} catch (err) {
			return errorHandler(res, err);
		}
	},

	async login(req, res, next) {
		try {
			const result = await userService.login(req.body);
			return res.json(result);
		} catch (err) {
			return errorHandler(res, err);
		}
	},

	async getUser(req, res, next) {
		try {
			const id = req.user.id;
			const user = await userService.getById(id);
			return res.json(user);
		} catch (err) {
			return errorHandler(res, err);
		}
	},	

	async list(req, res, next) {
		try {
			const users = await userService.list();
			return res.json(users);
		} catch (err) {
			return errorHandler(res, err);
		}
	},

	async getById(req, res, next) {
		try {
			const id = req.params.id;
			const user = await userService.getById(id);
			return res.json(user);
		} catch (err) {
			return errorHandler(res, err);
		}
	},

	async update(req, res, next) {
		try {
			const id = req.params.id;
			const updated = await userService.update(id, req.body);
			return res.json(updated);
		} catch (err) {
			return errorHandler(res, err);
		}
	},

	async remove(req, res, next) {
		try {
			const id = req.params.id;
			const result = await userService.remove(id);
			return res.json(result);
		} catch (err) {
			return errorHandler(res, err);
		}
	}
};

export default userController;