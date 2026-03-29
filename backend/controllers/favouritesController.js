const pool = require('../config/database');

// Get user's favourites
exports.getFavourites = async (req, res) => {
  try {
    const userId = req.user.id;

    const connection = await pool.getConnection();

    // Get all favourites for the user with property details
    const [favourites] = await connection.query(
      `SELECT p.*, f.id as favourite_id FROM favourites f
       JOIN properties p ON f.property_id = p.id
       WHERE f.user_id = ?
       ORDER BY f.created_at DESC`,
      [userId]
    );

    connection.release();

    return res.status(200).json({ favourites });
  } catch (error) {
    console.error('Get favourites error:', error);
    return res.status(500).json({ error: 'Failed to fetch favourites' });
  }
};

// Add to favourites
exports.addFavourite = async (req, res) => {
  try {
    const userId = req.user.id;
    const { propertyId } = req.body;

    if (!propertyId) {
      return res.status(400).json({ error: 'Property ID is required' });
    }

    const connection = await pool.getConnection();

    // Check if property exists
    const [properties] = await connection.query('SELECT * FROM properties WHERE id = ?', [propertyId]);

    if (properties.length === 0) {
      connection.release();
      return res.status(404).json({ error: 'Property not found' });
    }

    // Check if already in favourites
    const [existingFav] = await connection.query(
      'SELECT * FROM favourites WHERE user_id = ? AND property_id = ?',
      [userId, propertyId]
    );

    if (existingFav.length > 0) {
      connection.release();
      return res.status(409).json({ error: 'Property already in favourites' });
    }

    // Add to favourites
    await connection.query('INSERT INTO favourites (user_id, property_id) VALUES (?, ?)', [userId, propertyId]);

    connection.release();

    return res.status(201).json({ message: 'Property added to favourites' });
  } catch (error) {
    console.error('Add favourite error:', error);
    return res.status(500).json({ error: 'Failed to add favourite' });
  }
};

// Remove from favourites
exports.removeFavourite = async (req, res) => {
  try {
    const userId = req.user.id;
    const { propertyId } = req.body;

    if (!propertyId) {
      return res.status(400).json({ error: 'Property ID is required' });
    }

    const connection = await pool.getConnection();

    // Check if favourite exists
    const [existingFav] = await connection.query(
      'SELECT * FROM favourites WHERE user_id = ? AND property_id = ?',
      [userId, propertyId]
    );

    if (existingFav.length === 0) {
      connection.release();
      return res.status(404).json({ error: 'Property not in favourites' });
    }

    // Remove from favourites
    await connection.query('DELETE FROM favourites WHERE user_id = ? AND property_id = ?', [userId, propertyId]);

    connection.release();

    return res.status(200).json({ message: 'Property removed from favourites' });
  } catch (error) {
    console.error('Remove favourite error:', error);
    return res.status(500).json({ error: 'Failed to remove favourite' });
  }
};

// Get all properties (for dashboard display)
exports.getProperties = async (req, res) => {
  try {
    const connection = await pool.getConnection();

    const [properties] = await connection.query('SELECT * FROM properties');

    connection.release();

    return res.status(200).json({ properties });
  } catch (error) {
    console.error('Get properties error:', error);
    return res.status(500).json({ error: 'Failed to fetch properties' });
  }
};
