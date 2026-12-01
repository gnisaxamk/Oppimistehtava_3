import express from 'express';
import { prisma } from '../lib/prisma.ts';
import { Virhe } from '../errors/virhekasittelija.ts';

const apiHenkilotRouter: express.Router = express.Router();

// GET /api/henkilot

apiHenkilotRouter.get('/', async (_req: express.Request, res: express.Response) => {
    const henkilot = await prisma.henkilo.findMany({

        
        select: { id: true, etunimi: true, sukunimi: true, titteli: true, kuva: true },
        orderBy: [{ sukunimi: 'asc' }, { etunimi: 'asc' }],
    });

    // findMany palauttaa tyhjän taulukon, ei null
    if (henkilot.length === 0) throw new Virhe(404, 'Henkilötietoja ei löytynyt');

    res.json(henkilot);
});

export default apiHenkilotRouter;
