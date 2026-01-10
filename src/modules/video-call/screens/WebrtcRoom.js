import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import useWebRtc from '../hooks/useWebRtc';
import { RTCView } from 'react-native-webrtc';
import IconContainer from '../components/IconContainer';

import MaterialCommunityIcons from 'react-native-vector-icons/MaterialIcons';
import FeatherIcon from 'react-native-vector-icons/Feather';

const WebrtcRoomScreen = () => {
  const {
    localMicOn,
    localWebcamOn,
    localStream,
    remoteStream,
    toggleMic,
    toggleCamera,
    switchCamera,
    leave,
  } = useWebRtc();
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#050A0E',
        paddingHorizontal: 12,
        paddingVertical: 12,
      }}
    >
      {localStream ? (
        <RTCView
          objectFit={'cover'}
          style={{ flex: 1, backgroundColor: '#050A0E' }}
          streamURL={localStream.toURL()}
        />
      ) : null}
      {remoteStream ? (
        <RTCView
          objectFit={'cover'}
          style={{
            flex: 1,
            backgroundColor: '#050A0E',
            marginTop: 8,
          }}
          streamURL={remoteStream.toURL()}
        />
      ) : null}
      <View
        style={{
          marginVertical: 12,
          flexDirection: 'row',
          justifyContent: 'space-evenly',
        }}
      >
        <IconContainer
          backgroundColor={'red'}
          onPress={() => {
            leave();
          }}
          Icon={() => {
            return (
              <MaterialCommunityIcons name="call-end" size={26} color="#FFF" />
            );
          }}
        />
        <IconContainer
          style={{
            borderWidth: 1.5,
            borderColor: '#2B3034',
          }}
          backgroundColor={!localMicOn ? '#fff' : 'transparent'}
          onPress={() => {
            toggleMic();
          }}
          Icon={() => {
            return localMicOn ? (
              <FeatherIcon name="mic" size={24} color="#FFF" />
            ) : (
              <FeatherIcon name="mic-off" size={28} color="#1D2939" />
            );
          }}
        />
        <IconContainer
          style={{
            borderWidth: 1.5,
            borderColor: '#2B3034',
          }}
          backgroundColor={!localWebcamOn ? '#fff' : 'transparent'}
          onPress={() => {
            toggleCamera();
          }}
          Icon={() => {
            return localWebcamOn ? (
              <FeatherIcon name="video" size={24} color="#FFF" />
            ) : (
              <FeatherIcon name="video-off" size={24} color="#1D2939" />
            );
          }}
        />
        <IconContainer
          style={{
            borderWidth: 1.5,
            borderColor: '#2B3034',
          }}
          backgroundColor={'transparent'}
          onPress={() => {
            switchCamera();
          }}
          Icon={() => {
            return (
              <MaterialCommunityIcons
                name="cameraswitch"
                size={24}
                color="#FFF"
              />
            );
          }}
        />
      </View>
    </View>
  );
};

export default WebrtcRoomScreen;

const styles = StyleSheet.create({});
