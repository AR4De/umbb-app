CREATE TABLE IF NOT EXISTS departments (
  id SERIAL PRIMARY KEY,
  name TEXT UNIQUE,
  description TEXT
);

CREATE TABLE IF NOT EXISTS announcements (
  id SERIAL PRIMARY KEY,
  title TEXT,
  content TEXT
);

INSERT INTO departments (name, description) VALUES
('Computer Science', 'Computer systems, networks and artificial intelligence.'),
('Mathematics', 'Analysis, algebra, probability and statistics.'),
('Physics', 'Materials physics, energy and theoretical physics.'),
('Chemistry', 'Organic chemistry, analytical chemistry and materials chemistry.'),
('Biology', 'Cell biology, microbiology and ecology.')
ON CONFLICT (name) DO NOTHING;
