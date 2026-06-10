export const generatedMultiplicationTale = 
(
    number: number 
): string[] => {
    const results: string[] = []
    for(let i=1; i<14; i++)
        {
            results.push(
                `${number} x ${i} = ${number * i}`
            );
        }

        return results;
};

