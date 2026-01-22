/* eslint-disable react-native/no-inline-styles */
import { Dimensions, StatusBar, TouchableOpacity, View } from 'react-native';
import { RTCView } from 'react-native-webrtc';
import { scale, verticalScale } from '../../../utils/styling';
import IconContainer from '../components/IconContainer';

const { width, height } = Dimensions.get('window');

import MaterialCommunityIcons from 'react-native-vector-icons/MaterialIcons';

import FeatherIcon from 'react-native-vector-icons/Feather';
import IonIcon from 'react-native-vector-icons/Ionicons';

import { Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const WebRtcRoomScreeen = ({
  localStrem,
  remoteStrem,
  leave,
  localMicOn,
  localWebcamOn,
  switchCamera,
  toggleMic,
  toggleCamera,
}) => {
  return (
    <SafeAreaView
      style={{
        flex: 1,
      }}
    >
      <StatusBar barStyle={'light-content'} backgroundColor={'#585CE5'} />

      <View style={{ flex: 1, width, height, backgroundColor: '#585CE5' }}>
        <View
          style={{
            flex: 1,
            borderColor: '#777AF3',
            borderBottomLeftRadius: 80,
            borderBottomRightRadius: 80,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {remoteStrem ? (
            <RTCView style={{ flex: 1 }} streamURL={remoteStrem?.toURL()} />
          ) : (
            <Text>No remote stream</Text>
          )}
          <View
            style={{
              position: 'absolute',
              width: scale(100),
              height: verticalScale(165),
              top: scale(10),
              right: scale(10),
              borderWidth: 1,
              borderRadius: 10,
              overflow: 'hidden',
              zIndex: 50,
            }}
          >
            {localStrem ? (
              <RTCView
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: 20,
                }}
                streamURL={localStrem.toURL()}
              />
            ) : (
              <Text>No local stream</Text>
            )}
          </View>
        </View>
        <View
          style={{
            height: 150,
            paddingVertical: verticalScale(20),
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <TouchableOpacity
            onPress={leave}
            style={{
              position: 'absolute',
              justifyContent: 'center',
              alignItems: 'center',
              top: -verticalScale(30),
              backgroundColor: '#585ce5',
              padding: scale(20),
              borderRadius: 80,
            }}
          >
            <View
              style={{
                height: 65,
                width: 65,
                borderRadius: 100,
                backgroundColor: '#EB4B4B',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <MaterialCommunityIcons
                name="call-end"
                size={24}
                color={'white'}
              />
            </View>
          </TouchableOpacity>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: scale(70),
              marginTop: verticalScale(20),
            }}
          >
            <View
              style={{
                flexDirection: 'row',
                gap: scale(20),
              }}
            >
              <IconContainer
                backgroundColor={!localWebcamOn ? '#fff' : 'transparent'}
                onPress={() => {
                  toggleCamera();
                }}
                Icon={() => {
                  return localWebcamOn ? (
                    <FeatherIcon name="video" size={20} color="#FFF" />
                  ) : (
                    <FeatherIcon name="video-off" size={20} color="#fff" />
                  );
                }}
              />

              <IconContainer
                onPress={() => {
                  toggleMic();
                }}
                Icon={() => {
                  return localMicOn ? (
                    <FeatherIcon name="mic" size={20} color="#FFF" />
                  ) : (
                    <FeatherIcon name="mic-off" size={20} color="#fff" />
                  );
                }}
              />
            </View>
            <View
              style={{
                flexDirection: 'row',
                gap: scale(20),
              }}
            >
              <IconContainer
                backgroundColor={'red'}
                onPress={() => {
                  leave();
                }}
                Icon={() => {
                  return (
                    <IonIcon
                      name="chatbubble-ellipses-outline"
                      size={20}
                      color="#FFF"
                    />
                  );
                }}
              />

              <IconContainer
                onPress={() => {
                  switchCamera();
                }}
                Icon={() => {
                  return (
                    <IonIcon
                      name="camera-reverse-outline"
                      size={20}
                      color="#FFF"
                    />
                  );
                }}
              />
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default WebRtcRoomScreeen;
