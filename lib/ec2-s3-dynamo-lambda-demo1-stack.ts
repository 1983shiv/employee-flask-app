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

    // 
    const empAppBucket = "";

    // 3. Created userData for flaskApp
    const userData = ec2.UserData.forLinux()
    userData.addCommands(
      `
      wget https://aws-tc-largeobjects.s3-us-west-2.amazonaws.com/DEV-AWS-MO-GCNv2/FlaskApp.zip
      unzip FlaskApp.zip
      cd FlaskApp/
      yum -y install python3-pip
      pip install -r requirements.txt
      yum -y install stress
      export PHOTOS_BUCKET=${empAppBucket}
      export AWS_DEFAULT_REGION=ap-south-1
      export DYNAMO_MODE=on
      FLASK_APP=application.py /usr/local/bin/flask run --host=0.0.0.0 --port=80
    `);    

    // 4. Created the ec2 instance in default vpc with created sg
    const instance = new ec2.Instance(this, "empAppCompute", {
      vpc,
      vpcSubnets: { subnetType: ec2.SubnetType.PUBLIC},
      instanceType: ec2.InstanceType.of(ec2.InstanceClass.T3, ec2.InstanceSize.MICRO),
      machineImage: ec2.MachineImage.latestAmazonLinux2023(),
      securityGroup: sg,
      userData,
      keyPair: undefined
    })

    new cdk.CfnOutput(this, "publicIP", {
      value: instance.instancePublicIp
    })

    new cdk.CfnOutput(this, "publicDNS", {
      value: instance.instancePublicDnsName
    })
  }
}
