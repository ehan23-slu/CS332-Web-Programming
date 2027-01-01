// Example of connecting to MongoDB in the cloud

import { MongoClient } from "mongodb";
import dotenv from "dotenv";

// load .env file
dotenv.config();

// .env variables will now be in process.env

const url = `mongodb+srv://${process.env.DB_HOST}/?authSource=%24external&authMechanism=MONGODB-X509&tlsCertificateKeyFile=${encodeURIComponent(process.env.CERT_FILE)}`;

// create a new MongClient
const client = new MongoClient(url);

// make a fuction to connect to the server and perform operations
async function run(){
    try{
    // establish and verify a connection
    await client.connect();
    console.log("Connected successfully to server");

    // DO SOMETHING!
    const collection = client.db(process.env.DB_NAME).collection("test");

    await collection.insertOne({
        name: "test",
        date: new Date()
    });

    } finally {
        // this always executes after te try block, even if 
        // there is an exception

        // disconnect from the mongodb server
        await client.close();
    }
}

run().catch(console.dir);