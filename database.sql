
DROP TABLE IF EXISTS `leave_requests`;
DROP TABLE IF EXISTS `employees`;

CREATE TABLE `employees` (
  `id` varchar(36) NOT NULL DEFAULT (uuid()),
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL UNIQUE,
  `phoneNumber` varchar(20) DEFAULT NULL,
  `role` enum('employee','admin') NOT NULL DEFAULT 'employee',
  `avatarUrl` varchar(255) DEFAULT NULL,
  `totalLeaveDays` int NOT NULL DEFAULT 20,
  `createdAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
);

INSERT INTO `employees` (id, name, email, phoneNumber, role, avatarUrl, totalLeaveDays) VALUES
('d1a2b3c4-e5f6-7890-1234-567890abcdef', 'Admin User', 'admin@pearl.com', '0712345679', 'admin', 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxwZXJzb24lMjBwb3J0cmFpdHxlbnwwfHx8fDE3NjM4NDAwOTZ8MA&ixlib=rb-4.1.0&q=80&w=1080', 25),
('a1b2c3d4-e5f6-7890-1234-567890abcde0', 'Jane Doe', 'jane.doe@pearl.com', '0712345678', 'employee', 'https://images.unsplash.com/photo-1531123414780-f74242c2b052?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8cGVyc29uJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzYzODQwMDk2fDA&ixlib=rb-4.1.0&q=80&w=1080', 20),
('b1c2d3e4-f5a6-7890-1234-567890abcde1', 'John Smith', 'john.smith@pearl.com', '0787654321', 'employee', 'https://images.unsplash.com/photo-1600180758890-6b94519a8ba6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxwZXJzb24lMjBwb3J0cmFpdHxlbnwwfHx8fDE3NjM4NDAwOTZ8MA&ixlib=rb-4.1.0&q=80&w=1080', 22),
('c1d2e3f4-a5b6-7890-1234-567890abcde2', 'Emily White', 'emily.white@pearl.com', '0777654321', 'employee', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBwb3J0cmFpdHxlbnwwfHx8fDE3NjM4NDAwOTZ8MA&ixlib=rb-4.1.0&q=80&w=1080', 20);

CREATE TABLE `leave_requests` (
  `id` varchar(36) NOT NULL DEFAULT (uuid()),
  `employeeId` varchar(36) NOT NULL,
  `startDate` date NOT NULL,
  `endDate` date NOT NULL,
  `leaveType` enum('annual','sick','comp-off') NOT NULL,
  `reason` text,
  `status` enum('pending','approved','rejected') NOT NULL DEFAULT 'pending',
  `createdAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `employeeId` (`employeeId`),
  CONSTRAINT `leave_requests_ibfk_1` FOREIGN KEY (`employeeId`) REFERENCES `employees` (`id`)
);

INSERT INTO `leave_requests` (employeeId, startDate, endDate, leaveType, reason, status) VALUES
('a1b2c3d4-e5f6-7890-1234-567890abcde0', '2024-08-15', '2024-08-20', 'annual', 'Family vacation to the coast.', 'approved'),
('a1b2c3d4-e5f6-7890-1234-567890abcde0', '2024-09-02', '2024-09-02', 'sick', 'Feeling unwell, doctor''s appointment.', 'approved'),
('a1b2c3d4-e5f6-7890-1234-567890abcde0', '2024-10-10', '2024-10-12', 'annual', 'Short trip for a wedding.', 'pending'),
('b1c2d3e4-f5a6-7890-1234-567890abcde1', '2024-08-22', '2024-08-23', 'comp-off', 'Taking time off for extra hours worked last month.', 'pending'),
('c1d2e3f4-a5b6-7890-1234-567890abcde2', '2024-07-29', '2024-07-29', 'sick', 'Migraine.', 'rejected');

