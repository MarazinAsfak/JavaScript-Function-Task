
let voterAge = 18;

let votingEligibility = (voterAgeComparition)=>{

    if(voterAgeComparition >=18){
        return "Eligible Foe Voting";
    }
    else {
        return "Not Eligible For Voting";
    }

}
votingEligibility(voterAge);