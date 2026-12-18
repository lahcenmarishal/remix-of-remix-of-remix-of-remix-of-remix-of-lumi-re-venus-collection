type OrderWriter = () => Promise<void>;

async function attempt(writer: OrderWriter): Promise<boolean> {
  try {
    await writer();
    return true;
  } catch {
    return false;
  }
}

export async function attemptOrderWrites(writeToSheets: OrderWriter, writeToDatabase: OrderWriter) {
  const [sheetsSaved, databaseSaved] = await Promise.all([
    attempt(writeToSheets),
    attempt(writeToDatabase),
  ] as const);

  if (!sheetsSaved && !databaseSaved) {
    throw new Error('Impossible d’enregistrer la demande de commande.');
  }

  return { sheetsSaved, databaseSaved };
}