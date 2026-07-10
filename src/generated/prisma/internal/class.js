"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPrismaClientClass = getPrismaClientClass;
const runtime = __importStar(require("@prisma/client/runtime/client"));
const config = {
    "previewFeatures": [],
    "clientVersion": "7.8.0",
    "engineVersion": "3c6e192761c0362d496ed980de936e2f3cebcd3a",
    "activeProvider": "postgresql",
    "inlineSchema": "// This is your Prisma schema file,\n// learn more about it in the docs: https://pris.ly/d/prisma-schema\n\n// Get a free hosted Postgres database in seconds: `npx create-db`\n\ngenerator client {\n  provider = \"prisma-client\"\n  output   = \"../src/generated/prisma\"\n}\n\ndatasource db {\n  provider = \"postgresql\"\n}\n\nmodel Admin {\n  id       String @id @default(uuid())\n  username String @unique\n  email    String @unique\n  password String\n\n  @@map(\"admins\")\n}\n\nmodel Category {\n  id        String     @id @default(uuid())\n  name      String     @unique\n  icon      String\n  buildings Building[]\n\n  @@map(\"categories\")\n}\n\nmodel Building {\n  id          String   @id @default(uuid())\n  name        String\n  description String?  @db.Text\n  latitude    Float\n  longitude   Float\n  image       String?\n  floor       Int\n  categoryId  String\n  category    Category @relation(fields: [categoryId], references: [id], onDelete: Restrict, onUpdate: Cascade)\n  createdAt   DateTime @default(now())\n  updatedAt   DateTime @updatedAt\n\n  @@index([name])\n  @@index([categoryId])\n  @@map(\"buildings\")\n}\n",
    "runtimeDataModel": {
        "models": {},
        "enums": {},
        "types": {}
    },
    "parameterizationSchema": {
        "strings": [],
        "graph": ""
    }
};
config.runtimeDataModel = JSON.parse("{\"models\":{\"Admin\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"username\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"email\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"password\",\"kind\":\"scalar\",\"type\":\"String\"}],\"dbName\":\"admins\"},\"Category\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"name\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"icon\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"buildings\",\"kind\":\"object\",\"type\":\"Building\",\"relationName\":\"BuildingToCategory\"}],\"dbName\":\"categories\"},\"Building\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"name\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"description\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"latitude\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"longitude\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"image\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"floor\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"categoryId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"category\",\"kind\":\"object\",\"type\":\"Category\",\"relationName\":\"BuildingToCategory\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"}],\"dbName\":\"buildings\"}},\"enums\":{},\"types\":{}}");
config.parameterizationSchema = {
    strings: JSON.parse("[\"where\",\"Admin.findUnique\",\"Admin.findUniqueOrThrow\",\"orderBy\",\"cursor\",\"Admin.findFirst\",\"Admin.findFirstOrThrow\",\"Admin.findMany\",\"data\",\"Admin.createOne\",\"Admin.createMany\",\"Admin.createManyAndReturn\",\"Admin.updateOne\",\"Admin.updateMany\",\"Admin.updateManyAndReturn\",\"create\",\"update\",\"Admin.upsertOne\",\"Admin.deleteOne\",\"Admin.deleteMany\",\"having\",\"_count\",\"_min\",\"_max\",\"Admin.groupBy\",\"Admin.aggregate\",\"category\",\"buildings\",\"Category.findUnique\",\"Category.findUniqueOrThrow\",\"Category.findFirst\",\"Category.findFirstOrThrow\",\"Category.findMany\",\"Category.createOne\",\"Category.createMany\",\"Category.createManyAndReturn\",\"Category.updateOne\",\"Category.updateMany\",\"Category.updateManyAndReturn\",\"Category.upsertOne\",\"Category.deleteOne\",\"Category.deleteMany\",\"Category.groupBy\",\"Category.aggregate\",\"Building.findUnique\",\"Building.findUniqueOrThrow\",\"Building.findFirst\",\"Building.findFirstOrThrow\",\"Building.findMany\",\"Building.createOne\",\"Building.createMany\",\"Building.createManyAndReturn\",\"Building.updateOne\",\"Building.updateMany\",\"Building.updateManyAndReturn\",\"Building.upsertOne\",\"Building.deleteOne\",\"Building.deleteMany\",\"_avg\",\"_sum\",\"Building.groupBy\",\"Building.aggregate\",\"AND\",\"OR\",\"NOT\",\"id\",\"name\",\"description\",\"latitude\",\"longitude\",\"image\",\"floor\",\"categoryId\",\"createdAt\",\"updatedAt\",\"equals\",\"in\",\"notIn\",\"lt\",\"lte\",\"gt\",\"gte\",\"not\",\"contains\",\"startsWith\",\"endsWith\",\"icon\",\"every\",\"some\",\"none\",\"username\",\"email\",\"password\",\"is\",\"isNot\",\"connectOrCreate\",\"upsert\",\"createMany\",\"set\",\"disconnect\",\"delete\",\"connect\",\"updateMany\",\"deleteMany\",\"increment\",\"decrement\",\"multiply\",\"divide\"]"),
    graph: "kwEcMAc-AABqADA_AAAEABBAAABqADBBAQAAAAFaAQAAAAFbAQAAAAFcAQBhACEBAAAAAQAgAQAAAAEAIAc-AABqADA_AAAEABBAAABqADBBAQBhACFaAQBhACFbAQBhACFcAQBhACEAAwAAAAQAIAMAAAUAMAQAAAEAIAMAAAAEACADAAAFADAEAAABACADAAAABAAgAwAABQAwBAAAAQAgBEEBAAAAAVoBAAAAAVsBAAAAAVwBAAAAAQEIAAAJACAEQQEAAAABWgEAAAABWwEAAAABXAEAAAABAQgAAAsAMAEIAAALADAEQQEAcQAhWgEAcQAhWwEAcQAhXAEAcQAhAgAAAAEAIAgAAA4AIARBAQBxACFaAQBxACFbAQBxACFcAQBxACECAAAABAAgCAAAEAAgAgAAAAQAIAgAABAAIAMAAAABACAPAAAJACAQAAAOACABAAAAAQAgAQAAAAQAIAMVAACLAQAgFgAAjQEAIBcAAIwBACAHPgAAaQAwPwAAFwAQQAAAaQAwQQEATwAhWgEATwAhWwEATwAhXAEATwAhAwAAAAQAIAMAABYAMBQAABcAIAMAAAAEACADAAAFADAEAAABACAHGwAAYgAgPgAAYAAwPwAAIgAQQAAAYAAwQQEAAAABQgEAAAABVgEAYQAhAQAAABoAIA4aAABoACA-AABjADA_AAAcABBAAABjADBBAQBhACFCAQBhACFDAQBkACFECABlACFFCABlACFGAQBkACFHAgBmACFIAQBhACFJQABnACFKQABnACEDGgAAigEAIEMAAGsAIEYAAGsAIA4aAABoACA-AABjADA_AAAcABBAAABjADBBAQAAAAFCAQBhACFDAQBkACFECABlACFFCABlACFGAQBkACFHAgBmACFIAQBhACFJQABnACFKQABnACEDAAAAHAAgAwAAHQAwBAAAHgAgAQAAABwAIAEAAAAaACAHGwAAYgAgPgAAYAAwPwAAIgAQQAAAYAAwQQEAYQAhQgEAYQAhVgEAYQAhARsAAIkBACADAAAAIgAgAwAAIwAwBAAAGgAgAwAAACIAIAMAACMAMAQAABoAIAMAAAAiACADAAAjADAEAAAaACAEGwAAiAEAIEEBAAAAAUIBAAAAAVYBAAAAAQEIAAAnACADQQEAAAABQgEAAAABVgEAAAABAQgAACkAMAEIAAApADAEGwAAewAgQQEAcQAhQgEAcQAhVgEAcQAhAgAAABoAIAgAACwAIANBAQBxACFCAQBxACFWAQBxACECAAAAIgAgCAAALgAgAgAAACIAIAgAAC4AIAMAAAAaACAPAAAnACAQAAAsACABAAAAGgAgAQAAACIAIAMVAAB4ACAWAAB6ACAXAAB5ACAGPgAAXwAwPwAANQAQQAAAXwAwQQEATwAhQgEATwAhVgEATwAhAwAAACIAIAMAADQAMBQAADUAIAMAAAAiACADAAAjADAEAAAaACABAAAAHgAgAQAAAB4AIAMAAAAcACADAAAdADAEAAAeACADAAAAHAAgAwAAHQAwBAAAHgAgAwAAABwAIAMAAB0AMAQAAB4AIAsaAAB3ACBBAQAAAAFCAQAAAAFDAQAAAAFECAAAAAFFCAAAAAFGAQAAAAFHAgAAAAFIAQAAAAFJQAAAAAFKQAAAAAEBCAAAPQAgCkEBAAAAAUIBAAAAAUMBAAAAAUQIAAAAAUUIAAAAAUYBAAAAAUcCAAAAAUgBAAAAAUlAAAAAAUpAAAAAAQEIAAA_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-AABqADA_AAAEABBAAABqADBBAQBhACFaAQBhACFbAQBhACFcAQBhACEAAAAAAAABYgEAAAABAWIBAAAAAQViCAAAAAFoCAAAAAFpCAAAAAFqCAAAAAFrCAAAAAEFYgIAAAABaAIAAAABaQIAAAABagIAAAABawIAAAABAWJAAAAAAQUPAACPAQAgEAAAkgEAIF8AAJABACBgAACRAQAgZQAAGgAgAw8AAI8BACBfAACQAQAgZQAAGgAgAAAACw8AAHwAMBAAAIEBADBfAAB9ADBgAAB-ADBhAAB_ACBiAACAAQAwYwAAgAEAMGQAAIABADBlAACAAQAwZgAAggEAMGcAAIMBADAJQQEAAAABQgEAAAABQwEAAAABRAgAAAABRQgAAAABRgEAAAABRwIAAAABSUAAAAABSkAAAAABAgAAAB4AIA8AAIcBACADAAAAHgAgDwAAhwEAIBAAAIYBACABCAAAjgEAMA4aAABoACA-AABjADA_AAAcABBAAABjADBBAQAAAAFCAQBhACFDAQBkACFECABlACFFCABlACFGAQBkACFHAgBmACFIAQBhACFJQABnACFKQABnACECAAAAHgAgCAAAhgEAIAIAAACEAQAgCAAAhQEAIA0-AACDAQAwPwAAhAEAEEAAAIMBADBBAQBhACFCAQBhACFDAQBkACFECABlACFFCABlACFGAQBkACFHAgBmACFIAQBhACFJQABnACFKQABnACENPgAAgwEAMD8AAIQBABBAAACDAQAwQQEAYQAhQgEAYQAhQwEAZAAhRAgAZQAhRQgAZQAhRgEAZAAhRwIAZgAhSAEAYQAhSUAAZwAhSkAAZwAhCUEBAHEAIUIBAHEAIUMBAHIAIUQIAHMAIUUIAHMAIUYBAHIAIUcCAHQAIUlAAHUAIUpAAHUAIQlBAQBxACFCAQBxACFDAQByACFECABzACFFCABzACFGAQByACFHAgB0ACFJQAB1ACFKQAB1ACEJQQEAAAABQgEAAAABQwEAAAABRAgAAAABRQgAAAABRgEAAAABRwIAAAABSUAAAAABSkAAAAABBA8AAHwAMF8AAH0AMGEAAH8AIGUAAIABADAAARsAAIkBACAAAAAJQQEAAAABQgEAAAABQwEAAAABRAgAAAABRQgAAAABRgEAAAABRwIAAAABSUAAAAABSkAAAAABA0EBAAAAAUIBAAAAAVYBAAAAAQIAAAAaACAPAACPAQAgAwAAACIAIA8AAI8BACAQAACTAQAgBQAAACIAIAgAAJMBACBBAQBxACFCAQBxACFWAQBxACEDQQEAcQAhQgEAcQAhVgEAcQAhAAAAAAMVAAYWAAcXAAgAAAADFQAGFgAHFwAIAhUADBsfCwEaAAoBGyAAAAADFQAQFgARFwASAAAAAxUAEBYAERcAEgEaAAoBGgAKBRUAFxYAGhcAGzoAGDsAGQAAAAAABRUAFxYAGhcAGzoAGDsAGQECAQIDAQUGAQYHAQcIAQkKAQoMAgsNAwwPAQ0RAg4SBBETARIUARMVAhgYBRkZCRwbCh0hCh4kCh8lCiAmCiEoCiIqAiMrDSQtCiUvAiYwDicxCigyCikzAio2Dys3Eyw4Cy05Cy46Cy87CzA8CzE-CzJAAjNBFDRDCzVFAjZGFTdHCzhICzlJAjxMFj1NHA"
};
async function decodeBase64AsWasm(wasmBase64) {
    const { Buffer } = await import('node:buffer');
    const wasmArray = Buffer.from(wasmBase64, 'base64');
    return new WebAssembly.Module(wasmArray);
}
config.compilerWasm = {
    getRuntime: async () => await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.mjs"),
    getQueryCompilerWasmModule: async () => {
        const { wasm } = await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.wasm-base64.mjs");
        return await decodeBase64AsWasm(wasm);
    },
    importName: "./query_compiler_fast_bg.js"
};
function getPrismaClientClass() {
    return runtime.getPrismaClient(config);
}
//# sourceMappingURL=class.js.map