//generate an attendee badge given a name and a role
function generateAttendee(name,role)
{
    console.log(`"Name: ${name}, Role: ${role}"`);
}
generateAttendee("Alice","Speaker");
generateAttendee("Bob","Musician");
generateAttendee("Amy","Supervisor");

//console.log(totalCost);
function calculateCost(numberOfAttendees,costPerAttendee)
{
    let totalCost=0;
    totalCost=numberOfAttendees*costPerAttendee;
    if(numberOfAttendees>100)
        totalCost=totalCost-totalCost*0.1;
    console.log(totalCost);
}
calculateCost(120,25);
calculateCost(10,25);
calculateCost(200,50);
function isValidEmail(email)
{
    if(email.includes('@') && email.includes('.'))
        console.log("true");
    else
    console.log("false");
}
isValidEmail("johnDelacruz@email.com");
isValidEmail("bobemailcom");
isValidEmail("");

function isValid(email)
{
    let hasAt = false;
    let hasDot = false;
    for (const char of email) {
        if (char === "@") {
            hasAt = true;
        }
        if (char === ".") {
            hasDot = true;
        }
    }
        if (hasAt && hasDot) {console.log("true");}
        else {
            console.log("false");
        }
    
    }

    
isValid("abc@gmail.com");//true
isValid("abcgmailcom");//false
isValid("abc@gmailcom");//false
