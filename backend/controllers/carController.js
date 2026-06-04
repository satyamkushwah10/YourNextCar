import { supabase } from '../utils/supabase.js';

const carSelect = `
  *,
  car_images(id, image_url),
  users(id, name, email, phone, role, is_dealer_verified)
`;

export const getCars = async (req, res) => {
  try {
    const {
      brand, model, city, fuel_type, ownership,
      min_price, max_price, min_year, max_year,
      min_km, max_km, sort = 'latest', search, featured,
      page = 1, limit = 12,
    } = req.query;

    let query = supabase
      .from('cars')
      .select(carSelect, { count: 'exact' })
      .eq('status', 'approved');

    if (brand) query = query.ilike('brand', `%${brand}%`);
    if (model) query = query.ilike('model', `%${model}%`);
    if (city) query = query.ilike('city', `%${city}%`);
    if (fuel_type) query = query.eq('fuel_type', fuel_type);
    if (ownership) query = query.eq('ownership', ownership);
    if (min_price) query = query.gte('price', min_price);
    if (max_price) query = query.lte('price', max_price);
    if (min_year) query = query.gte('year', min_year);
    if (max_year) query = query.lte('year', max_year);
    if (min_km) query = query.gte('km_driven', min_km);
    if (max_km) query = query.lte('km_driven', max_km);
    if (featured === 'true') query = query.eq('featured', true);
    if (search) {
      query = query.or(`brand.ilike.%${search}%,model.ilike.%${search}%,city.ilike.%${search}%`);
    }

    if (sort === 'price_asc') query = query.order('price', { ascending: true });
    else if (sort === 'price_desc') query = query.order('price', { ascending: false });
    else query = query.order('created_at', { ascending: false });

    const offset = (Number(page) - 1) * Number(limit);
    query = query.range(offset, offset + Number(limit) - 1);

    const { data, error, count } = await query;
    if (error) return res.status(400).json({ error: error.message });

    res.json({ cars: data, total: count, page: Number(page), limit: Number(limit) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// export const getCarById = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { data, error } = await supabase
//       .from('cars')
//       .select(carSelect)
//       .eq('id', id)
//       .single();

//     if (error || !data) return res.status(404).json({ error: 'Car not found' });

//     const { data: similar } = await supabase
//       .from('cars')
//       .select('*, car_images(id, image_url)')
//       .eq('status', 'approved')
//       .eq('brand', data.brand)
//       .neq('id', id)
//       .limit(4);

//     res.json({ car: data, similar: similar || [] });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };
export const getCarById = async (req, res) => {
  try {
    const id = req.params.id;
    // console.log("ID:", id);
    console.log(req.params);
console.log(req.params.id);


    const { data, error } = await supabase
      .from('cars')
      .select(carSelect)
      .eq('id', id)
      .single();

    if (error || !data) {
      return res.status(404).json({ error: 'Car not found' });
    }

    const { data: similar, error: similarError } = await supabase
      .from('cars')
      .select('*, car_images(id, image_url)')
      .eq('status', 'approved')
      .eq('brand', data.brand)
      .neq('id', id)
      .limit(4);

    if (similarError) {
      console.error('Similar cars error:', similarError);
    }
console.log("Error:", error);
console.log("Data:", data);
    return res.json({
      car: data,
      similar: similar || [],
    });
  } catch (err) {
    return res.status(500).json({
      error: err.message,
    });
  }
};
export const addCar = async (req, res) => {
  try {
    const {
      brand, model, year, price, fuel_type, transmission,
      km_driven, ownership, city, description, phone, images,
    } = req.body;

    const { data: car, error } = await supabase
      .from('cars')
      .insert({
        user_id: req.user.id,
        brand, model, year: Number(year), price: Number(price),
        fuel_type, transmission, km_driven: Number(km_driven),
        ownership, city, description, phone: phone || req.user.phone,
        status: 'pending',
      })
      .select()
      .single();

    if (error) return res.status(400).json({ error: error.message });

    if (images?.length) {
      await supabase.from('car_images').insert(
        images.map((url) => ({ car_id: car.id, image_url: url }))
      );
    }

    const { data: full } = await supabase
      .from('cars')
      .select(carSelect)
      .eq('id', car.id)
      .single();

    res.status(201).json({ car: full });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateCar = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = { ...req.body };
    delete updates.images;

    const { data: existing } = await supabase
      .from('cars')
      .select('user_id')
      .eq('id', id)
      .single();

    if (!existing) return res.status(404).json({ error: 'Car not found' });
    if (existing.user_id !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized' });
    }

    const { data, error } = await supabase
      .from('cars')
      .update(updates)
      .eq('id', id)
      .select(carSelect)
      .single();

    if (error) return res.status(400).json({ error: error.message });

    if (req.body.images) {
      await supabase.from('car_images').delete().eq('car_id', id);
      await supabase.from('car_images').insert(
        req.body.images.map((url) => ({ car_id: id, image_url: url }))
      );
    }

    res.json({ car: data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const deleteCar = async (req, res) => {
  try {
    const { id } = req.params;
    const { data: existing } = await supabase
      .from('cars')
      .select('user_id')
      .eq('id', id)
      .single();

    if (!existing) return res.status(404).json({ error: 'Car not found' });
    if (existing.user_id !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized' });
    }

    await supabase.from('cars').delete().eq('id', id);
    res.json({ message: 'Car deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getMyCars = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('cars')
      .select(carSelect)
      .eq('user_id', req.user.id)
      .order('created_at', { ascending: false });

    if (error) return res.status(400).json({ error: error.message });
    res.json({ cars: data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const uploadImage = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

    const fileName = `${Date.now()}-${req.file.originalname}`;
    const { data, error } = await supabase.storage
      .from('car-images')
      .upload(fileName, req.file.buffer, {
        contentType: req.file.mimetype,
        upsert: false,
      });

    if (error) return res.status(400).json({ error: error.message });

    const { data: { publicUrl } } = supabase.storage
      .from('car-images')
      .getPublicUrl(data.path);

    res.json({ url: publicUrl });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const recordView = async (req, res) => {
  try {
    const { carId } = req.params;
    if (!req.user) return res.json({ ok: true });

    await supabase.from('recently_viewed').upsert(
      { user_id: req.user.id, car_id: carId, viewed_at: new Date().toISOString() },
      { onConflict: 'user_id,car_id' }
    );
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getRecentlyViewed = async (req, res) => {
  try {
    const { data } = await supabase
      .from('recently_viewed')
      .select('*, cars(*, car_images(id, image_url))')
      .eq('user_id', req.user.id)
      .order('viewed_at', { ascending: false })
      .limit(10);

    res.json({ cars: data?.map((r) => r.cars).filter(Boolean) || [] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const reportListing = async (req, res) => {
  try {
    const { carId } = req.params;
    const { reason } = req.body;
    await supabase.from('reports').insert({
      user_id: req.user?.id || null,
      car_id: carId,
      reason,
    });
    res.json({ message: 'Report submitted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
