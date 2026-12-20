INSERT INTO clients (name, contact_person, phone, email) VALUES
  ('Coca-Cola Kenya', 'John Kamau', '0712345678', 'john@coke.co.ke'),
  ('Mombasa Cement', 'Amina Hassan', '0723456789', 'amina@mombasacement.co.ke'),
  ('Total Energies', 'Peter Otieno', '0734567890', 'peter@totalenergies.co.ke'),
  ('Vivo Energy', 'Grace Wanjiku', '0745678901', 'grace@vivoenergy.co.ke');

INSERT INTO trucks (plate_number, type, capacity_tons, status) VALUES
  ('KDA 123A', 'Tanker', 30.0, 'available'),
  ('KDB 456B', 'Flatbed', 28.0, 'available'),
  ('KDC 789C', 'Box truck', 10.0, 'available');

INSERT INTO drivers (name, phone, license_no, status) VALUES
  ('Hassan Mwinyi', '0711111111', 'DL-10001', 'available'),
  ('David Mutua', '0722222222', 'DL-10002', 'available'),
  ('Joseph Kiprop', '0733333333', 'DL-10003', 'available');

INSERT INTO trips (client_id, truck_id, driver_id, origin, destination, cargo, rate, status, start_date) VALUES
  (2, 2, 1, 'Mombasa', 'Nairobi', 'Cement', 85000, 'pending', CURRENT_DATE),
  (3, 1, 2, 'Mombasa', 'Kisumu', 'Fuel', 150000, 'pending', CURRENT_DATE);
