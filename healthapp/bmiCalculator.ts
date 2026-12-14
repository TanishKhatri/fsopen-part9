interface parameters {
    height: number,
    weight: number
}

const parseArguments = (): parameters => {
    if (process.argv.length !== 4) {
        throw new Error("Invalid number of arguments");
    } 
    
    let h = Number(process.argv[2]);
    let w = Number(process.argv[3]);
    if (isNaN(h) || isNaN(w)) {
        throw new Error("One or more of the arguments is not a number");
    }

    return {
        height: h,
        weight: w
    }
}

const calculateBmi = (height: number, weight: number): string => {
    const heightMeters: number = height / 100;
    const bmiValue: number = weight / (heightMeters * heightMeters);

    if (bmiValue < 16.0) {
        return "Underweight (Severe thinness)";
    } else if (bmiValue >= 16.0 && bmiValue < 17.0) {
        return "Underweight (Moderate thinness)"
    } else if (bmiValue >= 17.0 && bmiValue < 18.5) {
        return "Underweight (Mild thinness)"
    } else if (bmiValue >= 18.5 && bmiValue < 25.0) {
        return "Normal range";
    } else if (bmiValue >= 25.0 && bmiValue < 30.0) {
        return "Overweight (Pre-obese)";
    } else if (bmiValue >= 30.0 && bmiValue < 35.0) {
        return "Obese (Class I)"
    } else if (bmiValue >= 35.0 && bmiValue < 40.0) {
        return "Obese (Class II)";
    } else {
        return "Obese (Class III)"
    }
}

try {
    const { height, weight } = parseArguments();
    console.log(calculateBmi(height, weight));
} catch(error: unknown) {
    let errorMessage: string = "Something went wrong. ";
    if (error instanceof Error) {
        errorMessage += error.message;
    }

    console.log(errorMessage);
}

export {};