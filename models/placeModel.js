import { Schema, model } from 'mongoose';

const placeSchema = new Schema({
    name : {
        type : String,
        required : [true, 'Please enter place name'],
        trim : true
    },
    price : {
        type : Number,
        required : [true, 'Please enter package price'],
        min : [0, 'Price cannot be negative'],
        max : [20000000, 'Price cannot exceed 20 million']
    },
    description : {
        type : String,
        required : [true, 'Please enter place description']
    }
});

const placeModel = new model(placeSchema, 'Place');

export default placeModel;