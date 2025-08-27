const pgp=require('pg-promise')()
const db=pgp('postgresql://neondb_owner:npg_Wip7nZxaFdq0@ep-hidden-heart-adaql5wk-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require');
db.one('select $1 as value',123)
    .then((data)=>{
        console.log('data ',data.value);
    })
    .catch((error)=>{
        console.log('error: ',error);
    })
module.exports=db;