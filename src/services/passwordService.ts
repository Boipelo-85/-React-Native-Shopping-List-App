import * as Crypto from "expo-crypto";

//Password function for hashing section
export async function hashPassword(password: string, salt?: string) {
  const passwordSalt = salt ?? Crypto.randomUUID();
  const passwordHash = await Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    `${passwordSalt}:${password}`,
  );
  return { passwordSalt, passwordHash };
}

//Expo section to verify the password
export async function verifyPassword(
  password: string,
  salt: string,
  expectedHash: string,
) {
  const result = await hashPassword(password, salt);
  return result.passwordHash === expectedHash;
}
