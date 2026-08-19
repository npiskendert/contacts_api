const mongoose = require('mongoose');

const UserSchema = mongoose.Schema({

    username:{
        type: String,
        required :[true,  'Please add the user name ']
    },
    email:{
        type: String,
        required :[true,  'Please add the user name '],
        unique: [true, 'Email address is already taken']
    },
    password:{
        type: String,
        required :[true,  'Please add the password ']
    }
},{ timestapmes:true });

module.exports =mongoose.model('User', UserSchema);