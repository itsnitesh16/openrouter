import { prisma } from "db";
import { randomBytes } from "node:crypto";

const API_KEY_PREFIX = "sk-or-v1-";
const API_KEY_LENGTH = 40;
const ALPHABET_SET = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function generateSecureRandomString(length: number, alphabet: string): string {
  const alphabetLength = alphabet.length;
  const maxByte = Math.floor(256 / alphabetLength) * alphabetLength;
  let result = "";

  while (result.length < length) {
    const bytes = randomBytes(Math.ceil((length - result.length) * 1.5));

    for (const byte of bytes) {
      if (byte >= maxByte) {
        continue;
      }

      result += alphabet[byte % alphabetLength];
      if (result.length === length) {
        break;
      }
    }
  }

  return result;
}

export abstract class ApiKey {
  static createRandomApiKey(): string {
    const suffixKey = generateSecureRandomString(API_KEY_LENGTH, ALPHABET_SET);
    return `${API_KEY_PREFIX}${suffixKey}`;
  }

  static async createApiKey({ name, userId }: { name: string, userId: number }): Promise<{ id: string, apiKey: string }> {
    const apiKey = this.createRandomApiKey();
    const apiKeyDb = await prisma.apiKey.create({
      data: {
        name,
        apiKey,
        userId,
      }
    });

    return {
      id: apiKeyDb.id.toString(),
      apiKey,
    };
  }


  static async getApiKeys({ userId }: { userId: number }) {
    const apiKeys = await prisma.apiKey.findMany({
      where: {
        userId,
        deleted: false,
      }
    })

    return apiKeys.map((apiKey) => ({
      id: apiKey.id.toString(),
      name: apiKey.name,
      apiKey: apiKey.apiKey,
      disabled: apiKey.disabled,
      creditsConsumed: apiKey.creditsConsumed,
      lastUsed: apiKey.lastUsed,
    }))
  }

  static async updateApiKey({ userId, apiKeyId, disabled }: { userId: number, apiKeyId: number, disabled: boolean }) {
    await prisma.apiKey.update({
      where: {
        id: apiKeyId,
        userId
      },
      data: {
        disabled: true,
      }
    })
  }


  static async deleteApiKey({ apiKeyId, userId }: { apiKeyId: number, userId: number }) {
    await prisma.apiKey.update({
      where: {
        id: apiKeyId,
        userId,
      },
      data: {
        deleted: true,
      }
    })
  }

}
