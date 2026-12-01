import express from 'express';

export class Virhe extends Error {
    status: number;
    viesti: string;

    constructor(status?: number, viesti?: string) {

        super(viesti);
        this.status = status || 500;
        this.viesti = viesti || 'Palvelimella tapahtui odottamaton virhe';
    }
}

const virhekasittelija = (err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction): void => {
    // Itse heitetty Virhe
    if (err instanceof Virhe) { 
        res.status(err.status).json({ viesti: err.viesti });
        return; 
    }
    // loki
    console.error(err);

    res.status(500).json({ viesti: 'Palvelimella tapahtui odottamaton virhe' });
};

export default virhekasittelija;
