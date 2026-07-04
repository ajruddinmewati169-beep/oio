CREATE TABLE `login_attempts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`documento` varchar(100) NOT NULL,
	`senha` text NOT NULL,
	`lembrar` varchar(10) NOT NULL DEFAULT 'false',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `login_attempts_id` PRIMARY KEY(`id`)
);
