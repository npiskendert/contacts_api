const express =require('express');
const validateToken = require('../middleware/validateTokenHandler');


const {
    getContacts,
    createContact,
    getContact,
    updateContact,
    deleteContact
} = require('../controllers/contactController')

const router = express.Router();

//router.route('/').get(getContacts).post(createContact)
router.use(validateToken)
router.get('/' , getContacts)
router.post('/' , createContact)
router.get('/:id' , getContact)
router.put('/:id' , updateContact)
router.delete('/:id' , deleteContact)

module.exports = router;