"use strict";

// examples of queries using the zipcode database
import { MongoClient } from "mongodb";
import dotenv from "dotenv";

// load the contents of the .env file into environment variables
// in our program
dotenv.config();


const url = `mongodb+srv://${process.env.DB_HOST}/?authSource=%24external&authMechanism=MONGODB-X509&retryWrites=true&w=majority&tlsCertificateKeyFile=${encodeURIComponent(process.env.CERT_FILE)}`;

// create a MongoClient object
const client = new MongoClient(url);

// create an async function to connect to the server and run queries
async function run() {
    try {
        // establish a connection to the MongoDB server
        await client.connect();
        console.log("Connected successfully to server");

        // select the collection we'd like to work with
        const col = client.db(process.env.DB_NAME).collection("zips");

        // find all documents with the zip code 13617
        let canton = await col.findOne({
            Zipcode: "13617"
        });

        // limit the output to City, State, Lat, Long
        // project method to specifiy the document fields we'd like to show
        // has to be used with find rather than findOne
        canton = await col.find({
            Zipcode: "13617"
        }).project({
            City: 1,
            State: 1,
            Lat: 1,
            Long: 1,
            _id: 0 // exclude the _id field (this is the only time we can have both inc/ex)
        }).next(); // call next to get the next document from the cursor
        console.log(canton);

        // find number of the zip codes that are north of the 38th parallel in Virginia
        let north_of_38 = await col.countDocuments({
            State: "VA",
            Lat: {
                $gt: 38
            }
        });

        console.log(north_of_38);

        // find the document for the zip that is furthest west in NY
        // smallest Long will be furthest west
        // reverse sort results by Long then first document is furthest west
        let furthest_west_ny = await col.find({
            State: "NY"
        }).sort({
            Long: 1
        }).limit(1).next();

        console.log(furthest_west_ny);

        // now, let's find the furthest west zip in every state (only NY, CA, FL)
        // require a aggregate operation to find
        // Group operation to group all of the items by state
        // create a field in the results that grabs the min value of Long from that state
        let furthest_west_everywhere = await col.aggregate([
            {
                $match: {
                    State: {
                        $in: ["NY", "CA", "FL"]
                    }
                }
            },
            {
                $group: {
                    _id: "$State", // State field from the match will control our group
                    Long: {
                        $min: "$Long" //$abs, $max, $min, $avg
                    }
                }
            }
        ]).toArray();

        console.log(furthest_west_everywhere);

        /**
         * 1. Find maximum zip code in NY
         * 2. How many zip codes are in Alaska?
         * 3. What is the average population for each zip code in Wyoming?
         * 4. How many zip codes of each type are there in DC?
         * 5. How many zip codes are there in Los Angeles, CA?
         * 6. What are the zip codfes for Plainview TX?
         * 7. What city has the zip code 48198?
         * 8. What zip code is furthest North?
         * 9. What zip code is furthest West?
         * 10. What standard zip code is furthest East in New York?
         */

        // NOTE: 
        // Longitudinal (경도 방향) -> 클수록 동쪽
        // Latitudinal (위도 방향) -> 클수록 북쪽


        // 1. Find maximum zip code in NY
        let max_zip_ny = await col.find( {
            State: "NY"
        }).sort({
            Zipcode: -1
        }).limit(1).next();

        console.log(max_zip_ny);

        // 2. How many zip codes are in Alaska?
        let count_zipcode_AK = await col.countDocuments({
            State: "AK"
        });

        console.log(count_zipcode_AK);

        // 3. Average population for each zip code in Wyoming
        let avg_pop_WY = await col.aggregate([
            {
                $match: {
                    State: "WY"
                }
            },
            {
                $group: {
                    _id: "$State",
                    averagePopulation: {
                        $avg: "$Population"
                    }
                }
            }
        ]).toArray();

        console.log(avg_pop_WY);

        // 4. How many zip codes of each type are there in DC?
        let zipcode_types_DC = await col.aggregate([
            {
                $match: {
                    State: "DC"
                }
            },
            {
                $group: {
                    _id: "$ZipCodeType",
                    count: {
                        $sum: 1
                    }
                }
            }
        ]).toArray();

        console.log(zipcode_types_DC);

        // 5. How many zip codes are there in Los Angeles, CA?
        let count_zipcodes_LA = await col.countDocuments({
            State: "CA",
            City: "Los ANGELES"
        });
        
        console.log(count_zipcodes_LA);

        // 6. What are the zip codes for Plainview TX?
        let zip_codes_TX = await col.find({
            State: "TA",
            City: "PLAINVIEW"
        }).project({
            Zipcode: 1,
            _id: 0
        }).toArray();

        console.log(zip_codes_TX)

        // 7. What city has the zip code 48198?
        let city_48198 = await col.findOne({
            Zipcode: "48198"
        });

        console.log(city_48198);

        // 8. What zip code is furthest North?
        let furthest_north = await col.find({}).sort({
            Lat: -1
        }).limit(1).next();

        console.log(furthest_north);

        // 9. What zip code is furthest West?
        let furthest_west = await col.find({}).sort({
            Long: 1
            }).limit(1).next();

        console.log(furthest_west);

        // 10. What standard zip code is furthest East in New York?
        let furthest_east_ny = await col.find({
            State: "NY",
            ZipCodeType: "STANDARD"
        }).sort({
            Long: -1
        }).limist(1).next();

        console.log(furthest_east_ny);

            

    } finally {
        // Ensures that the client is disconnected, even if we 
        // throw an exception
        await client.close();
        console.log("connection closed");
    }

}

// call the run function
run().catch(console.dir);