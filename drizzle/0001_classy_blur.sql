CREATE TABLE `exportHistory` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`transformationId` int NOT NULL,
	`exportFormat` enum('text','image','pdf','json') NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `exportHistory_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `platforms` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(50) NOT NULL,
	`displayName` varchar(100) NOT NULL,
	`imageWidth` int NOT NULL,
	`imageHeight` int NOT NULL,
	`characterLimit` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `platforms_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `transformations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`originalContent` text NOT NULL,
	`platformId` int NOT NULL,
	`rewrittenContent` text,
	`imageUrl` varchar(500),
	`imagePrompt` text,
	`status` enum('pending','completed','failed') NOT NULL DEFAULT 'pending',
	`errorMessage` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `transformations_id` PRIMARY KEY(`id`)
);
