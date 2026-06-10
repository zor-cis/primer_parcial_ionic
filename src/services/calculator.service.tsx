export interface QuadraticResult{
    x1: number,
    x2: number
}

export const solveQuadratic = (
    a: number,
    b: number,
    c: number
): QuadraticResult => {
    const discriminant = b*b - 4 * a*c;
    if(discriminant<0)
        throw new Error('No real solution');

    const x1 = (-b + Math.sqrt(discriminant)) / (2*a);
    const x2 = (-b + Math.sqrt(discriminant)) / (2*a);

    return {x1, x2};
}