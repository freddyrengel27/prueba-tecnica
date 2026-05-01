import houseService from './houseService.js';

const houseController = {
	async create(req, res, next) {
		try {
			const created = await houseService.create(req.body, req.user.id);
			return res.status(201).json(created);
		} catch (err) {
			return next(err);
		}
	},

	async list(req, res, next) {
		try {
			const items = await houseService.list(req.user.id, req.query);
			return res.json(items);
		} catch (err) {
			return next(err);
		}
	},

	async getOne(req, res, next) {
		try {
			const id = req.params.id;
			const item = await houseService.getById(id);
			return res.json(item);
		} catch (err) {
			return next(err);
		}
	},

	async update(req, res, next) {
		try {
			const id = req.params.id;
			const updated = await houseService.update(id, req.body, req.user.id);
			return res.json(updated);
		} catch (err) {
			return next(err);
		}
	},

	async remove(req, res, next) {
		try {
			const id = req.params.id;
			const result = await houseService.remove(id, req.user.id);
			return res.json(result);
		} catch (err) {
			return next(err);
		}
	},

	async listStatus(req, res, next) {
		try {
			const status = await houseService.listStatus();
			return res.json(status);
		} catch (err) {
			return next(err);
		}
	}
	
}

export default houseController;