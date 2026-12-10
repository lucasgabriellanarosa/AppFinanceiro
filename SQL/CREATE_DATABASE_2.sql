-- USERS
CREATE TABLE "users" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "username" VARCHAR(16) NOT NULL,
    "email" VARCHAR(128) NOT NULL,
    "cpf" VARCHAR(11) NOT NULL,
    "password" TEXT NOT NULL,
    "created_at" TIMESTAMP(0) WITH TIME ZONE NOT NULL,
    PRIMARY KEY ("id")
);

-- ACCOUNTS
CREATE TABLE "accounts" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "name" VARCHAR(24) NOT NULL,
    "balance" BIGINT NOT NULL,
    "created_at" TIMESTAMP(0) WITH TIME ZONE NOT NULL,
    PRIMARY KEY ("id"),
    FOREIGN KEY ("user_id") REFERENCES "users" ("id")
);

CREATE TABLE "transaction_type" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "name" VARCHAR(16) NOT NULL,
    PRIMARY KEY ("id")
);

-- CATEGORIES
CREATE TABLE "categories" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "type_id" UUID NOT NULL,
    "name" VARCHAR(20) NOT NULL,
    "created_at" TIMESTAMP(0) WITH TIME ZONE NOT NULL,
    PRIMARY KEY ("id"),
    FOREIGN KEY ("user_id") REFERENCES "users" ("id"),
    FOREIGN KEY ("type_id") REFERENCES "transaction_type" ("id")
);

-- TRANSACTIONS
CREATE TABLE "transactions" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "account_id" UUID NOT NULL,
    "category_id" UUID,
    "related_account_id" UUID,
    "type_id" UUID NOT NULL,
    "amount" BIGINT NOT NULL,
    "description" text,
    "date" TIMESTAMP(0) WITH TIME ZONE NOT NULL,
    "created_at" TIMESTAMP(0) WITH TIME ZONE NOT NULL,
    PRIMARY KEY ("id"),
    FOREIGN KEY ("user_id") REFERENCES "users" ("id"),
    FOREIGN KEY ("account_id") REFERENCES "accounts" ("id"),
    FOREIGN KEY ("category_id") REFERENCES "categories" ("id"),
    FOREIGN KEY ("related_account_id") REFERENCES "accounts" ("id"),
    FOREIGN KEY ("type_id") REFERENCES "transaction_type" ("id")
);