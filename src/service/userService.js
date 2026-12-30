import DatabaseOperations from "../core/dbOperations";
import User from "../models/user";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const MIN_SECRET_LENGTH = 32;

// Compared against when no user matches, so a wrong email takes as long as a wrong password.
const DUMMY_HASH = bcrypt.hashSync('no-such-user', 10);

class UserService {
    constructor() {
        this.dbOperations = new DatabaseOperations(User);
    }

    get secret() {
        const secret = process.env.JWT_SECRET;
        if (!secret || secret.length < MIN_SECRET_LENGTH) {
            throw new Error(`JWT_SECRET must be set to at least ${MIN_SECRET_LENGTH} characters`);
        }
        return secret;
    }

    async getUserDetailsbyEmail(email) {
        const filter = { email: { $eq: String(email).trim().toLowerCase() } };
        const projection = { email: 1, password: 1, role: 1, isActive: 1 };
        return this.dbOperations.findOne(filter, projection);
    }

    /** Returns a session token, or null when the email or password is wrong. Throws if the login can't be checked. */
    async login(email, password) {
        const { secret } = this;
        const user = await this.getUserDetailsbyEmail(email);
        const matches = await bcrypt.compare(password, user?.password ?? DUMMY_HASH);
        if (!user || !matches || user.isActive === false) return null;

        return jwt.sign({ userId: user._id, role: user.role }, secret, { algorithm: 'HS256', expiresIn: '24h' });
    }

    async verifyToken(token) {
        try {
            return jwt.verify(token, this.secret, { algorithms: ['HS256'] });
        } catch (error) {
            throw new Error('Invalid token');
        }
    }
}

export const userService = new UserService();
export default userService;