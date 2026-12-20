CREATE TABLE clients (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  contact_person VARCHAR(100),
  phone VARCHAR(20),
  email VARCHAR(100),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE trucks (
  id SERIAL PRIMARY KEY,
  plate_number VARCHAR(20) UNIQUE NOT NULL,
  type VARCHAR(50),
  capacity_tons NUMERIC(5,1),
  status VARCHAR(20) DEFAULT 'available'
);

CREATE TABLE drivers (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(20),
  license_no VARCHAR(50) UNIQUE,
  status VARCHAR(20) DEFAULT 'available'
);

CREATE TABLE trips (
  id SERIAL PRIMARY KEY,
  client_id INTEGER REFERENCES clients(id),
  truck_id INTEGER REFERENCES trucks(id),
  driver_id INTEGER REFERENCES drivers(id),
  origin VARCHAR(100),
  destination VARCHAR(100),
  cargo VARCHAR(100),
  rate NUMERIC(10,2),
  status VARCHAR(20) DEFAULT 'pending',
  start_date DATE,
  end_date DATE,
  created_at TIMESTAMP DEFAULT NOW()
);
