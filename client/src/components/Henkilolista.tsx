import React, { useEffect, useState } from 'react';
import { Alert, Avatar, Backdrop, CircularProgress, List, ListItem, ListItemAvatar, ListItemText } from '@mui/material';

// Palvelimen osoite: sekä API että kuvat haetaan täältä
const PALVELIN = "http://localhost:3103";

interface Henkilo {
  id: number;
  etunimi: string;
  sukunimi: string;
  titteli: string;
  kuva: string;
}

interface ApiData {
  henkilot: Henkilo[];
  virhe: string;
  haettu: boolean;
}

const Henkilolista: React.FC = (): React.ReactElement => {
  const [apiData, setApiData] = useState<ApiData>({
    henkilot: [],
    virhe: '',
    haettu: false,
  });

  const apiKutsu = async (): Promise<void> => {
    try {
      const yhteys = await fetch(`${PALVELIN}/api/henkilot`);

      if (yhteys.ok) {
        const data = await yhteys.json() as Henkilo[];
        setApiData({ henkilot: data, virhe: '', haettu: true });
      } else {
        // HTTP-virhe: palvelin vastasi, mutta status ei ole 2xx
        let virheteksti: string;
        switch (yhteys.status) {
          case 404: virheteksti = 'Henkilötietoja ei löytynyt'; break;
          case 500: virheteksti = 'Palvelimella tapahtui virhe'; break;
          default: virheteksti = `Odottamaton virhe (${yhteys.status})`; break;
        }
        setApiData((prev) => ({ ...prev, virhe: virheteksti, haettu: true }));
      }
    } catch {
      // Verkkovirhe: palvelimeen ei saatu yhteyttä lainkaan
      setApiData((prev) => ({ ...prev, virhe: 'Palvelimeen ei saada yhteyttä', haettu: true }));
    }
  };

  // Haetaan henkilöt kerran, kun komponentti on renderöity
  useEffect(() => {
    void apiKutsu();
  }, []);

  return (
    <>
      {apiData.virhe
        ? <Alert severity="error">{apiData.virhe}</Alert>
        : apiData.haettu
          ? <List>
              {apiData.henkilot.map((h: Henkilo) => (
                <ListItem key={ h.id }>
                  <ListItemAvatar>
                    <Avatar src={`${PALVELIN}/kuvat/${h.kuva}`} alt={`${h.etunimi} ${h.sukunimi}`} />
                  </ListItemAvatar>
                  <ListItemText primary={`${h.etunimi} ${h.sukunimi}`} secondary={h.titteli} />
                </ListItem>
              ))}
            </List>
          : <Backdrop open>
              <CircularProgress color="inherit" />
            </Backdrop>
      }
    </>
  );
};

export default Henkilolista;
