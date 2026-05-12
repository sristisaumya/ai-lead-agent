
exports.askAI = async(message)=>{

    const msg = message.toLowerCase();

    if(msg.includes("property")){
        return "Sure. What is your budget?"
    }

    if(msg.includes("budget")){
        return "Which location do you prefer?"
    }

    if(msg.includes("location")){
        return "How many BHK are you looking for?"
    }

    if(msg.includes("bhk")){
        return "Thanks. Our team will contact you."
    }

    return "Please tell your budget, location and BHK requirement.";

}