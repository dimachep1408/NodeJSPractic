import type { ControllerContract } from "./User.types";
import { UserService } from "./user.service";

export const UserController: ControllerContract = {
	registration: async (req, res) => {
		const {firstName, secondName, email, password} = req.body;
		console.log(firstName)
		console.log(req.body)
		const userData = {firstName, secondName, email, password, avatar: "standart_avatar.png"}

		const response = await UserService.registration(userData);

		if (typeof response === "string") {
			res.status(400).json(response);
			return;
		}

		res.status(200).json(response);
	},
	login: async (req, res) => {
		const {email, password} = req.body;

		const userData = { email, password }
		console.log(userData)

		const response = await UserService.login(userData);


		res.status(200).json(response);
	},
	me: async (req, res) => {
		const response = await UserService.me(res.locals.token);

		if (typeof response === "string") {
			res.status(400).json(response);
			return;
		}

		if (!response) {
			res.status(404).json("user not found");
			return;
		}

		res.status(200).json(response);
	},
	getById: async (req, res) => {
		const userId = Number(req.params.id);

		const response = await UserService.getById(userId);

		res.status(200).json(response);
	},
};
