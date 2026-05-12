const fs = require("fs");
const {getPropertyCount} = require("../services/propertyService");

function createEmptyConversation(){

return {

    conversationId: Date.now(),

    createdAt: new Date().toISOString(),

    step:1,

    name:"",
    location:"",
    propertyType:"",
    bhk:"",
    budget:"",
    consent:"",

    propertyCount:0,

    qualification:"Not Qualified"

};

}

let conversation = createEmptyConversation();

function saveTranscript(data){

    const file="./data/transcripts.json";

    let transcripts = JSON.parse(fs.readFileSync(file,"utf8"));

    transcripts.push({

        ...data,

        timestamp:new Date().toISOString()

    });

    fs.writeFileSync(file,JSON.stringify(transcripts,null,2));

}

function qualifyLead(){

    let budgetNumber = 0;

    const match = conversation.budget.match(/\d+/);

    if(match){
        budgetNumber = parseInt(match[0]);
    }

    if(
        conversation.propertyCount > 0 &&
        conversation.consent === "yes" &&
        budgetNumber >= 30
    ){

        conversation.qualification="Qualified";

    }
    else{

        conversation.qualification="Not Qualified";

    }

}

exports.createLead=(req,res)=>{

    const {name,email,phone}=req.body;

    if(!name || !email || !phone){

        return res.status(400).json({
            message:"All fields required"
        });

    }

    conversation = createEmptyConversation();

    conversation.name=name;

    res.json({

        message:"Lead captured",

        conversationId:conversation.conversationId,

        nextQuestion:
        `Hello — this is RealtyAssistant calling about the enquiry you submitted. Am I speaking with ${name}? (Yes/No)`

    });

}

exports.chatWithAI=async(req,res)=>{

    const {message}=req.body;

    let reply="";

    const msg=message.toLowerCase();

    if(!conversation.name && conversation.step===1){

        reply="Please submit lead details first.";

        return res.json({agent:reply});

    }

    // Confirm name
    if(conversation.step===1){

        if(msg==="yes"){

            reply="Which location are you searching in?";
            conversation.step=2;

        }
        else{

            reply="May I know your name?";
            conversation.step=1.5;

        }

    }

    else if(conversation.step===1.5){

        conversation.name=message;

        reply="Which location are you searching in?";
        conversation.step=2;

    }

    // Location
    else if(conversation.step===2){

        conversation.location=message;

        reply="Residential or Commercial?";
        conversation.step=3;

    }

    // Property type
    else if(conversation.step===3){

        conversation.propertyType=message;

        if(msg.includes("res")){

            reply="Which BHK: 1 / 2 / 3 / 4 ?";

        }
        else{

            reply="Shops, Offices, or Commercial Plot?";

        }

        conversation.step=4;

    }

    // BHK
    else if(conversation.step===4){

        conversation.bhk=message;

        reply="What is your budget?";

        conversation.step=5;

    }

    // Budget
    else if(conversation.step===5){

        conversation.budget=message;

        reply="Would you like a sales representative to call you to discuss? (Yes/No)";

        conversation.step=6;

    }

    // Consent + property search
    else if(conversation.step===6){

        conversation.consent=msg;

        const propertyData = await getPropertyCount(

            conversation.location,
            conversation.propertyType,
            conversation.bhk,
            conversation.budget

        );

        conversation.propertyCount=propertyData.count;

        qualifyLead();

        if(conversation.qualification==="Qualified"){

            reply =
            `Thanks — based on your inputs, we have ${conversation.propertyCount} matching properties. A sales representative will contact you soon. Lead status: Qualified.`;

        }
        else{

            reply =
            `Thanks for your time — currently we found ${conversation.propertyCount} matching properties. Lead status: Not Qualified. We will keep you posted.`;

        }

        conversation.step=7;

    }

    else if(conversation.step===7){

        reply="Conversation completed. Thank you for your time.";

    }

    saveTranscript({

        conversationId:conversation.conversationId,

        user:message,

        agent:reply,

        qualification:conversation.qualification

    });

    let budgetNumber = 0;

    const match = conversation.budget.match(/\d+/);

    if(match){
        budgetNumber = parseInt(match[0]);
    }

    res.json({

        conversationId:conversation.conversationId,

        user:message,

        agent:reply,

        qualificationSummary:{

            name:conversation.name,

            location:conversation.location,

            propertyType:conversation.propertyType,

            bhk:conversation.bhk,

            budget:conversation.budget,

            consent:conversation.consent,

            matchingProperties:conversation.propertyCount,

            propertySource:"https://realtyassistant.in",

            finalQualification:conversation.qualification,

            reason:
            conversation.propertyCount>0 &&
            conversation.consent==="yes" &&
            budgetNumber >=30
            ? "Qualified because budget is above 30L, matching properties exist and user consented."
            : "Not qualified because budget below 30L or user did not consent or no matching properties."

        },

        fullConversation:conversation

    });

};