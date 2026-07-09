import { useState, useEffect } from "react";
import { StreamChat } from "stream-chat";
import toast from "react-hot-toast";
import { initializeStreamClient, disconnectStreamClient } from "../lib/stream";
import { sessionApi } from "../api/sessions";

function useStreamClient(session, loadingSession, isHost, isParticipant) {
  const [streamClient, setStreamClient] = useState(null);
  const [call, setCall] = useState(null);
  const [chatClient, setChatClient] = useState(null);
  const [channel, setchannel] = useState(null);
  const [isInitializingCall, setIsInitializingCall] = useState(true);

  useEffect(() => {
    let videoCall = null;
    let chatClientInstance = null;

    const initCall = async () => {
      if (!session) return;
      if (!isHost && !isParticipant) return;
      if (session?.status === "completed") return;

      try {
        const { token, userId, username, profileImage } =
          await sessionApi.getStreamToken();
        const client = await initializeStreamClient(
          {
            id: userId,
            name: username,
            image: profileImage,
          },
          token,
        );
        console.log("client : ", client);

        setStreamClient(client);
        videoCall = client.call("default", session.callId);
        await videoCall.join({ create: true });
        setCall(videoCall);

        const apiKey = import.meta.env.VITE_STREAM_API_KEY;
        chatClientInstance = StreamChat.getInstance(apiKey);
        await chatClientInstance.connectUser(
          {
            id: userId,
            name: username,
            image: profileImage,
          },
          token,
        );

        setChatClient(chatClientInstance);
        const chatChannel = chatClientInstance.channel(
          "messaging",
          session.callId,
        );
        await chatChannel.watch();
        setchannel(chatChannel);
      } catch (error) {
        toast.error("Failed to join video Call");
        console.error("Error found on init Call", error);
      } finally {
        setIsInitializingCall(false);
      }
    };

    if (session && !loadingSession) initCall();

    // Clean Up
    return async () => {
      try {
        if (videoCall) await videoCall.leave();

        if (chatCallInstance) await chatCallInstance.disconnctUser();

        await disconnectStreamClient();
      } catch (error) {
        console.error("CleanUp Error ", error);
      }
    };
  }, [session, loadingSession, isHost, isParticipant]);

  return {
    streamClient,
    call,
    chatClient,
    channel,
    isInitializingCall,
  };
}

export default useStreamClient;
