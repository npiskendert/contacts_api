const asyncHandler = require("express-async-handler")
const Contact = require('../models/contactModel')

const getContacts = asyncHandler(async (req,res) =>{
    const contacts = await Contact.find({user_id: req.user.id})
    res.status(200).json(contacts)
});

const createContact = asyncHandler(async (req,res) =>{
    const {name, email, phone} = req.body;
    if(!name || !email || !phone) {
        res.status(400);
        throw new Error ('All fields must fill')
    }
    const contact = await Contact.create ({
        name,
        email,
        phone,
        user_id :req.user.id
    })
    
    res.status(201).json(contact)
});

const getContact = asyncHandler(async (req,res) =>{
    const contact = await Contact.findById(req.params.id)
    if(!contact){
        res.status(404);
        throw new Error('There is no contact with this id')
    }
    res.status(200).json(contact)
});

const updateContact = asyncHandler(async (req,res) =>{
    const contact = await Contact.findById(req.params.id)
    if(!contact){
        res.status(404);
        throw new Error('There is no contact with this id')
    }
    const uptadedContact = await Contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
            new:true
        }
    )
    if(contact.user_id.toString() !== req.user.id){
        res.status(403);
        throw new Error('User do not have permission to update this user')
    }
    res.status(200).json(updateContact)
    res.status(200).json({message: `Updated contact number ${req.params.id}`})
});

const deleteContact = asyncHandler(async(req,res) =>{
    const contact = await Contact.findById(req.params.id)
    if(!contact){
        res.status(404);
        throw new Error('There is no contact with this id')
    }
    if(contact.user_id.toString() !== req.user.id){
        res.status(403);
        throw new Error('User do not have permission to delete this user')
    }
    await Contact.deleteOne(contact);
    res.status(200).json(contact)
});

module.exports = {
    getContacts,
    createContact,
    getContact,
    updateContact,
    deleteContact
}
