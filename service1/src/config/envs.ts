import env from "env-var";

export const envs = {
    PORT: env.get("PORT").required().asPortNumber(),

    KAFKA: {
        CLIENT_ID: env.get("KAFKA_CLIENT_ID").required().asString(),

        BROKERS: env.get("KAFKA_BROKERS").required().asArray(","),

        GROUP_ID: env.get("KAFKA_GROUP_ID").required().asString()
    }
};