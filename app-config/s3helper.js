const AWS = require("aws-sdk");

const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY,
  secretAccessKey: process.env.AWS_SECRET_KEY,
  region: process.env.AWS_REGION,
  signatureVersion: "v4",
});

async function getSignedS3Url(key, expiresIn = 60 * 60 * 24) {
  if (!key) return null;

  const params = {
    Bucket: process.env.S3_BUCKET_NAME,
    Key: key,
    Expires: expiresIn,
  };

  return s3.getSignedUrlPromise("getObject", params);
}

module.exports = { getSignedS3Url };
