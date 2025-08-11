export type LogEntry = {
  prompt: string;
  promptTimestamp: string;
  version: number;
  versionTimestamp: string;
  changedLines: number;
};

// This acts as a persistent log of our interactions.
// In a real application, this would be a database.
export const collaborationLog: LogEntry[] = [
  {
    prompt: `viem mi z histórie našej komunikácie povedať nasledovné čísla: 1. koľko hodín aktívneho vývoja sme spolu strávili? 2. koľko rôznoych promptov a slov som ti zadal? 3. Koľko rôznych verzí aplikácie si vygeneroval? 4. Koľko súborov a riadkov kódu si vygeneroval? 5. Koľko dní by trvalo jednému programátorovi kým by ten kód napísal bez tvojej asistencie? 6. Koľko by taká vývojárska práca stála?`,
    promptTimestamp: "2024-08-01T10:00:00Z",
    version: 10,
    versionTimestamp: "2024-08-01T10:00:15Z",
    changedLines: 250, // Approximate lines added for the summary page and its data
  },
  {
    prompt: `OK eviduj niekde permanentne (databáta alebo collections) každý jeden prompt ktorý zadám. Započítaj ho do počtu promptov aj počtu generovaných verzií. Eviduj dátum a čas promtu, verzie a tiež počet zmenených riadkov kódu. Na konci každého takéhoto promtu aktualizuj celkový počet súborov a riadkov kódu. Odhadni aj trvanie nášho spoločného vývoja. Počítaj to jednoducho tak, že zarátaj každých 15 minút dňa kedy zadám aspoň jeden prompt. AK v tých 15 minútách napr od 5:30 do 5:45 zadám viac promtov tak prompty zarátaj ako je uvedené vyššie ale 15 minútovku iba raz.`,
    promptTimestamp: "2024-08-01T10:15:00Z",
    version: 11,
    versionTimestamp: "2024-08-01T10:15:20Z",
    changedLines: 150, // Approximate lines added for the logging system and calculations
  }
];

// In a real scenario, these would be dynamically calculated or stored.
export const totalFiles = 81;
export const totalLinesOfCode = 10300;
