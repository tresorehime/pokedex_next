const min_price = 10;

export function comptePrix (base_experience:number): number{
    const xp = base_experience ?? 0;
    return Math.max(min_price, Math.round(xp / 2));

}