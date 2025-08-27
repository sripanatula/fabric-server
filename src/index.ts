import { Hono } from 'hono';

// This ensures Hono's context `c` has the correct type for `c.env`
type HonoEnv = {
	Bindings: Env;
};

const app = new Hono<HonoEnv>();

app.get('/', async (c) => {
	try {
		// A simple query to test the D1 connection.
		// This query lists all tables in the database.
		const { results } = await c.env.fabric_db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all();
		return c.json({
			message: 'Successfully connected to D1!',
			tables: results,
		});
	} catch (e: any) {
		console.error('Failed to connect to D1:', e);
		return c.json(
			{
				message: 'Error connecting to D1 database.',
				error: e.message,
			},
			500
		);
	}
});

export default app;
