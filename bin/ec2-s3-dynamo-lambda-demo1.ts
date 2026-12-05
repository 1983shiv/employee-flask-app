#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib/core';
import { Ec2S3DynamoLambdaDemo1Stack } from '../lib/ec2-s3-dynamo-lambda-demo1-stack';

const app = new cdk.App();
new Ec2S3DynamoLambdaDemo1Stack(app, 'Ec2S3DynamoLambdaDemo1Stack', {
  env: { account: '178231953396', region: 'ap-south-1' },
});
