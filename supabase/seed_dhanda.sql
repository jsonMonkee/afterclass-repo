-- Seed all 6 original student Dhanda businesses into Supabase profile_submissions
-- Run this once in Supabase SQL Editor.

insert into profile_submissions (
  profile_type, name, role, organization, whatsapp, instagram,
  category, description, cover_image_url, logo_url, status
) values
  (
    'dhanda', 'Riya & Kabir (BBA 2026)', 'Home Bakery', 'Crumb & Co. Cookies',
    '+91 98300 12345', '@crumbandco.amity', 'Bakery & Cookies',
    'Gooey chocolate chunk, red velvet & lotus biscoff cookies baked warm every evening near hostel gates. (₹90 - ₹280)',
    'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=960&h=540&q=80',
    'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=240&h=240&q=80',
    'approved'
  ),
  (
    'dhanda', 'Aarav & Dev (B.Tech CSE)', 'Coffee Cart', 'Campus Roast Coffee Cart',
    '+91 98311 23456', '@campusroast.kol', 'Coffee & Brews',
    'Small-batch iced lattes, Vietnamese cold brew & hazelnut espresso poured fresh outside campus every morning. (₹70 - ₹180)',
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=960&h=540&q=80',
    'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=240&h=240&q=80',
    'approved'
  ),
  (
    'dhanda', 'Ananya Sen (B.Des Fashion)', 'Handmade Brand', 'Loop & Knot Crochet',
    '+91 98322 34567', '@loopandknot.in', 'Handmade & Crochet',
    'Handcrafted crochet totes, flower bouquets, bucket hats & cute plushie keychains made to order. (₹250 - ₹1,200)',
    'https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?auto=format&fit=crop&w=960&h=540&q=80',
    'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=240&h=240&q=80',
    'approved'
  ),
  (
    'dhanda', 'Ishita & Meera (BA J&MC)', 'Beauty Studio', 'Aura Nail Studio',
    '+91 98333 45678', '@auranails.newtown', 'Beauty & Nails',
    'Custom gel & acrylic nail extensions, chrome sets & reusable press-ons tailored to your fest fits. (₹399 - ₹1,499)',
    'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=960&h=540&q=80',
    'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=240&h=240&q=80',
    'approved'
  ),
  (
    'dhanda', 'Tanmay & Rahul (BHM 2026)', 'Restaurant', 'Newtown Spice Kitchen',
    '+91 98344 56789', '@newtownspicekitchen', 'Restaurant & Dining',
    'Cozy student-run eatery serving smoky tandoori rolls, momos, rice bowls & late-night combos near Amity. (₹120 - ₹399)',
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=960&h=540&q=80',
    'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=240&h=240&q=80',
    'approved'
  ),
  (
    'dhanda', 'Joydeep & Abhirup (B.Tech CSE)', 'Student Business', 'PixelCraft Merch Co.',
    '+91 98355 67890', '@pixelcraft.amity', 'Merch & Design',
    'Custom society hoodies, oversized tees, sticker packs & tote bags designed for campus clubs and creators. (₹299 - ₹1,199)',
    'https://images.unsplash.com/photo-1523381294911-8d3cead13475?auto=format&fit=crop&w=960&h=540&q=80',
    'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=240&h=240&q=80',
    'approved'
  );

