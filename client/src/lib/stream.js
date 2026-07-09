import { StreamVideoClient } from "@stream-io/video-react-sdk";

const apiKey = import.meta.env.VITE_STREAM_API_KEY;

let client = null;

//Initializing client for video Call
export const initializeStreamClient = async (user, token) => {
  // if the user is alreasy present isted of creating again return it
  if (client && client?.user?.id === user.id) {
    return client;
  }

  if (client) {
    await disconnectStreamClient();
  }
  if (!apiKey) throw new Error("Stream ApiKey is not provided");
  client = new StreamVideoClient({ apiKey, user, token });
  return client;
};

export const disconnectStreamClient = async () => {
  if (client) {
    try {
      await client.disconnectUser();
      client = null;
    } catch (error) {
      console.error("Error found while disconnecting stream client", error);
    }
  }
};
