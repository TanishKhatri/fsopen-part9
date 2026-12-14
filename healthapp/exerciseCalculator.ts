interface Result {
  periodLength: number,
  trainingDays: number,
  success: boolean,
  rating: number,
  ratingDescription: string,
  target: number,
  average: number
}

interface input {
    period: number[],
    target: number
}

const parseArguments = (): input => {
    const period: number[] = [];
    if (process.argv.length <= 2) {
        throw new Error("Not enough arguments");
    }

    const target = Number(process.argv[2]);
    if (isNaN(target)) {
        throw new Error("Given target is not a number");
    }

    for (let i = 3; i < process.argv.length; i++) {
        let curr = Number(process.argv[i]);
        if (isNaN(curr)) {
            throw new Error("Only numbers are allowed in arguments");
        }
        period.push(curr);
    }

    return { period, target };
}

const calculateExercises = (period: number[], target: number): Result => {
    const average = (period.reduce((sum, curr) => sum + curr, 0)) / period.length;
    const periodLength = period.length;
    const trainingDays = period.filter((hours) => hours > 0).length;
    const success = average >= target ? true : false;
    
    let rating;
    let ratingDescription;
    if (average >= target) {
        rating = 3;
        ratingDescription = "Well Done! You met your target";
    } else if ( average >= (target / 2)) {
        rating = 2;
        ratingDescription = "Good try! Could do better";
    } else {
        rating = 1;
        ratingDescription = "You need alot of improvement :(";
    }

    return {
        periodLength,
        trainingDays,
        success,
        rating,
        ratingDescription,
        target,
        average
    };
}

try {
    const { period, target } = parseArguments();
    console.log(calculateExercises(period, target));
} catch (error: unknown) {
    let errorMessage = "Something went wrong. ";
    if (error instanceof Error) {
        errorMessage += error.message;    
    }

    console.log(errorMessage);
}

export {};