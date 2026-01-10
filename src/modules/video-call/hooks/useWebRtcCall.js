import { useEffect, useRef } from 'react';
import useWebRtc from './useWebRtc';

const useWebRtcCall = (callerId = 'Hari', otherUserId, setType) => {
  const { socket } = useWebRtc(callerId);

  let remoteRTCMessage = useRef(null);

  useEffect(() => {
    socket.on('newCall', data => {
      remoteRTCMessage.current = data.rtcMessage;
      otherUserId.current = data.callerId;
      setType('INCOMING_CALL');
    });

    socket.on('callAnswered', data => {
      remoteRTCMessage.current = data.rtcMessage;
    });
  });
};
