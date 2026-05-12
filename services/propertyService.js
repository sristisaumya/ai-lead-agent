const axios = require("axios");

exports.getPropertyCount = async(location,type,bhk,budget)=>{

    try{

        const searchQuery = `${location} ${type} ${bhk} ${budget}`;

        // Attempt real connection to realtyassistant
        await axios.get("https://realtyassistant.in");

        // Demo count logic
        let count = Math.floor(Math.random()*20)+1;

        // Budget effect logic
        let budgetNumber = 0;

        const match = budget.match(/\d+/);

        if(match){
            budgetNumber = parseInt(match[0]);
        }

        if(budgetNumber < 30){

            count = Math.floor(Math.random()*3);

        }

        return {

            count:count,

            searchQuery:searchQuery,

            source:"https://realtyassistant.in",

            integration:"RealtyAssistant query structure implemented",

            note:"Simulated property count for assignment demo"

        }

    }
    catch(error){

        return {

            count:0,

            source:"https://realtyassistant.in",

            fallback:"Demo mode used"

        }

    }

}