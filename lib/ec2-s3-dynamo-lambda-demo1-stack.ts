import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import * as ec2 from "aws-cdk-lib/aws-ec2"

export class Ec2S3DynamoLambdaDemo1Stack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // 1. Get the default vpc
    const vpc = ec2.Vpc.fromLookup(this, "defaultVpc", { isDefault: true});

    // 2. Created the SG to allow ssh(22) and http(80)
    const sg = new ec2.SecurityGroup(this, "EmpSG", {
      vpc,
      description: "Allow ssh and http",
      allowAllOutbound: true
    })

    sg.addIngressRule(ec2.Peer.anyIpv4(), ec2.Port.tcp(22), "SSH");
    sg.addIngressRule(ec2.Peer.anyIpv4(), ec2.Port.tcp(80), "http");

  }
}
