
let voterAge = 20;

let votingEligibility = (voterAgeComparition)=>{

    if(voterAgeComparition >=18){
        return "Eligible For Voting";
    }
    else {
        return "Not Eligible For Voting";
    }

}
let votingEligibilty=votingEligibility(voterAge);
console.log(`Voter ${votingEligibilty}`);