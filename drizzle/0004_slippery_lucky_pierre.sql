CREATE TABLE `publishedContent` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`transformationId` int NOT NULL,
	`platformId` int NOT NULL,
	`scheduledFor` timestamp NOT NULL,
	`status` enum('scheduled','published','failed') NOT NULL DEFAULT 'scheduled',
	`publishedAt` timestamp,
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `publishedContent_id` PRIMARY KEY(`id`)
);
