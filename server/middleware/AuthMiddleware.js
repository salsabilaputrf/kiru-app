import { verifyAccessToken } from '../utils/jwt.js';
import { GetUserByIdDomain } from '../domains/UserDomain.js';

export const authenticate = async (req, res, next) => {
	try {
		const header = req.headers.authorization;

		if (!header?.startsWith('Bearer ')) {
			return res.status(401).json({
				success: false,
				code: 'TOKEN_MISSING',
				message: 'Token tidak ditemukan',
			});
		}

		const token = header.split(' ')[1];

		let decoded;
		try {
			decoded = verifyAccessToken(token);
		} catch (err) {
			const expired = err.name === 'TokenExpiredError';
			return res.status(401).json({
				success: false,
				code: expired ? 'TOKEN_EXPIRED' : 'TOKEN_INVALID',
				message: expired ? 'Token kedaluwarsa' : 'Token tidak valid',
			});
		}

		const user = await GetUserByIdDomain(decoded.id);
		if (!user) {
			return res.status(401).json({
				success: false,
				code: 'USER_NOT_FOUND',
				message: 'User tidak ditemukan',
			});
		}

		if (user.status !== 'active') {
			return res.status(403).json({
				success: false,
				code: 'ACCOUNT_INACTIVE',
				message: `Akun ${user.status}`,
			});
		}

		req.user = user;
		next();
	} catch (err) {
		console.error(err);
		return res.status(500).json({
			success: false,
			code: 'SERVER_ERROR',
			message: 'Terjadi kesalahan pada server',
		});
	}
};

export const authorize = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user?.role?.role_name)) {
    return res.status(403).json({ success: false, message: 'Akses ditolak' });
  }
  next();
};