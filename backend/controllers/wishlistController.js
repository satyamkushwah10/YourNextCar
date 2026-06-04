import { supabase } from '../utils/supabase.js';

const carSelect = '*, car_images(id, image_url), users(id, name, phone)';

export const getWishlist = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('wishlist')
      .select(`id, car_id, cars(${carSelect})`)
      .eq('user_id', req.user.id)
      .order('created_at', { ascending: false });

    if (error) return res.status(400).json({ error: error.message });
    res.json({ wishlist: data?.map((w) => ({ ...w, car: w.cars })) || [] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const toggleWishlist = async (req, res) => {
  try {
    const { carId } = req.params;

    const { data: existing } = await supabase
      .from('wishlist')
      .select('id')
      .eq('user_id', req.user.id)
      .eq('car_id', carId)
      .maybeSingle();

    if (existing) {
      await supabase.from('wishlist').delete().eq('id', existing.id);
      return res.json({ inWishlist: false, message: 'Removed from wishlist' });
    }

    await supabase.from('wishlist').insert({ user_id: req.user.id, car_id: carId });
    res.json({ inWishlist: true, message: 'Added to wishlist' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
