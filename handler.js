"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;

const { S3Client, PutObjectCommand } = require("@aws-sdk/client-s3");
const { getStreams } = require("./twitchService");

const s3 = new S3Client({ region:"us-east-2" });
const BUCKET_NAME = process.env.S3_BUCKET_NAME;

const handler = async () => {
    try {
        const streams = await getStreams(10);

        const fileContent = JSON.stringify(streams, null, 2);
        const fileName = `streams-${Date.now()}.json`;

        console.log("Subiendo a S3 =>", {
            bucket: BUCKET_NAME,
            region: "us-east-2",
            fileName
          });
          
        const command = new PutObjectCommand({
            Bucket: BUCKET_NAME,
            Key: fileName,
            Body: fileContent,
            ContentType: "application/json",
        });
        await s3.send(command);

        return {
            statusCode: 200,
            body: JSON.stringify({
                message: "Streams consultados y guardados en S3",
                file: fileName,
                bucket: BUCKET_NAME,
            }),
        };
    } catch (error) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: error.message }),
        };
    }
};

exports.handler = handler;
