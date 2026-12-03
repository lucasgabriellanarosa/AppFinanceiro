-- USERS
CREATE TABLE "users" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "name" VARCHAR(255) NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "cpf" VARCHAR(255) NOT NULL,
    "password" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMP(0) WITH TIME ZONE NOT NULL,
    PRIMARY KEY ("id")
);

-- ACCOUNTS
CREATE TABLE "accounts" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "initial_balance" BIGINT NOT NULL DEFAULT 0,
    "balance" BIGINT NOT NULL,
    "created_at" TIMESTAMP(0) WITH TIME ZONE NOT NULL,
    PRIMARY KEY ("id"),
    FOREIGN KEY ("user_id") REFERENCES "users" ("id")
);

-- CATEGORIES
CREATE TABLE "categories" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "type" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMP(0) WITH TIME ZONE NOT NULL,
    PRIMARY KEY ("id"),
    FOREIGN KEY ("user_id") REFERENCES "users" ("id")
);

-- TRANSACTIONS
CREATE TABLE "transactions" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "account_id" UUID NOT NULL,
    "category_id" UUID,
    "related_account_id" UUID,
    "type" VARCHAR(255) NOT NULL,
    "amount" BIGINT NOT NULL,
    "description" VARCHAR(255),
    "source" VARCHAR(255),
    "date" DATE NOT NULL,
    "created_at" TIMESTAMP(0) WITH TIME ZONE NOT NULL,
    "updated_at" TIMESTAMP(0) WITH TIME ZONE NOT NULL,
    PRIMARY KEY ("id"),
    FOREIGN KEY ("user_id") REFERENCES "users" ("id"),
    FOREIGN KEY ("account_id") REFERENCES "accounts" ("id"),
    FOREIGN KEY ("category_id") REFERENCES "categories" ("id"),
    FOREIGN KEY ("related_account_id") REFERENCES "accounts" ("id")
);