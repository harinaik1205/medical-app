import { StyleSheet } from 'react-native';
import React, { useRef, useState } from 'react';
import JoinScreen from './screens/JoinScreen';
import IncomingCallScreen from './screens/IncomingCall';
import OutgoingCallScreen from './screens/OutgoingCallScreen';
import DemoApp from './screens/example';
import WebrtcRoomScreen from './screens/WebrtcRoom';

const VideoCall = () => {
  const [type, setType] = useState('JOIN');

  const otherUserId = useRef(null);

  switch (type) {
    case 'JOIN':
      return <JoinScreen otherUserId={otherUserId} setType={setType} />;
    case 'INCOMING_CALL':
      return <IncomingCallScreen otherUserId={otherUserId} setType={setType} />;
    case 'OUTGOING_CALL':
      return <OutgoingCallScreen otherUserId={otherUserId} setType={setType} />;
    case 'WEBRTC_ROOM':
      return <WebrtcRoomScreen />;
    default:
      return <DemoApp />;
  }
};

export default VideoCall;

const styles = StyleSheet.create({});
