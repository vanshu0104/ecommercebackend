const bcrypt = require('bcrypt')

const hashPassword = async (password)=>{
    try{
        const saltRounds = 10
        const hashPassword = await bcrypt.hash(password,saltRounds)
        return hashPassword
    }catch(error){
        console.log(error);
    }
}

const comparePassword = (password,hashPassword)=>{
    return bcrypt.compare(password,hashPassword)
}

module.exports = {hashPassword,comparePassword}