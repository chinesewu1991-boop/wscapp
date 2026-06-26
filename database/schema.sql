CREATE TABLE stores (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  address VARCHAR(255),
  manager_name VARCHAR(50),
  phone VARCHAR(30),
  business_start TIME,
  business_end TIME,
  status VARCHAR(20) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE cameras (
  id SERIAL PRIMARY KEY,
  store_id INTEGER REFERENCES stores(id),
  name VARCHAR(100),
  rtsp_url TEXT NOT NULL,
  camera_type VARCHAR(50),
  area_name VARCHAR(50),
  status VARCHAR(20) DEFAULT 'online',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE employees (
  id SERIAL PRIMARY KEY,
  store_id INTEGER REFERENCES stores(id),
  name VARCHAR(50) NOT NULL,
  job_title VARCHAR(50),
  employee_no VARCHAR(50),
  photo_url TEXT,
  uniform_photo_url TEXT,
  shift_name VARCHAR(50),
  status VARCHAR(20) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE customer_flow (
  id SERIAL PRIMARY KEY,
  store_id INTEGER REFERENCES stores(id),
  camera_id INTEGER REFERENCES cameras(id),
  stat_date DATE NOT NULL,
  hour INTEGER,
  enter_count INTEGER DEFAULT 0,
  leave_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE welcome_speech_logs (
  id SERIAL PRIMARY KEY,
  store_id INTEGER REFERENCES stores(id),
  camera_id INTEGER REFERENCES cameras(id),
  speech_text TEXT,
  matched_keyword VARCHAR(100),
  confidence DECIMAL(5,2),
  occurred_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE uniform_check_logs (
  id SERIAL PRIMARY KEY,
  store_id INTEGER REFERENCES stores(id),
  camera_id INTEGER REFERENCES cameras(id),
  employee_id INTEGER REFERENCES employees(id),
  is_uniform BOOLEAN,
  is_badge BOOLEAN,
  confidence DECIMAL(5,2),
  image_url TEXT,
  occurred_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE abnormal_events (
  id SERIAL PRIMARY KEY,
  store_id INTEGER REFERENCES stores(id),
  camera_id INTEGER REFERENCES cameras(id),
  employee_id INTEGER REFERENCES employees(id),
  event_type VARCHAR(50),
  event_level VARCHAR(20),
  description TEXT,
  image_url TEXT,
  video_url TEXT,
  status VARCHAR(20) DEFAULT 'pending',
  rectify_note TEXT,
  occurred_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE daily_reports (
  id SERIAL PRIMARY KEY,
  store_id INTEGER REFERENCES stores(id),
  report_date DATE NOT NULL,
  total_score INTEGER,
  customer_count INTEGER,
  welcome_count INTEGER,
  welcome_rate DECIMAL(5,2),
  uniform_rate DECIMAL(5,2),
  abnormal_count INTEGER,
  report_content TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
