import { supabase } from '../utils/supabase.js';

export const getDashboard = async (req, res) => {
  try {
    const [
      { count: totalUsers },
      { count: totalListings },
      { count: activeListings },
      { count: featuredCars },
      { count: pendingListings },
    ] = await Promise.all([
      supabase.from('users').select('*', { count: 'exact', head: true }),
      supabase.from('cars').select('*', { count: 'exact', head: true }),
      supabase.from('cars').select('*', { count: 'exact', head: true }).eq('status', 'approved'),
      supabase.from('cars').select('*', { count: 'exact', head: true }).eq('featured', true),
      supabase.from('cars').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
    ]);

    res.json({
      stats: {
        totalUsers: totalUsers || 0,
        totalListings: totalListings || 0,
        activeListings: activeListings || 0,
        featuredCars: featuredCars || 0,
        pendingListings: pendingListings || 0,
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getAllListings = async (req, res) => {
  try {
    const { status } = req.query;
    let query = supabase
      .from('cars')
      .select('*, car_images(id, image_url), users(id, name, email)')
      .order('created_at', { ascending: false });

    if (status) query = query.eq('status', status);

    const { data, error } = await query;
    if (error) return res.status(400).json({ error: error.message });
    res.json({ cars: data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateListingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, featured } = req.body;

    const updates = {};
    if (status) updates.status = status;
    if (featured !== undefined) updates.featured = featured;

    const { data, error } = await supabase
      .from('cars')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) return res.status(400).json({ error: error.message });
    res.json({ car: data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const deleteListing = async (req, res) => {
  try {
    const { id } = req.params;
    await supabase.from('cars').delete().eq('id', id);
    res.json({ message: 'Listing deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) return res.status(400).json({ error: error.message });
    res.json({ users: data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { is_suspended, role, is_dealer_verified } = req.body;

    const { data, error } = await supabase
      .from('users')
      .update({ is_suspended, role, is_dealer_verified })
      .eq('id', id)
      .select()
      .single();

    if (error) return res.status(400).json({ error: error.message });
    res.json({ user: data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    await supabase.from('users').delete().eq('id', id);
    await supabase.auth.admin.deleteUser(id);
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
