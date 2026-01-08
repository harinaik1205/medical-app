import React, { useState, useRef } from 'react';
import {
  Button,
  SafeAreaView,
  StyleSheet,
  View,
  StatusBar,
} from 'react-native';
// import { Colors } from 'react-native/Libraries/NewAppScreen';
import {
  mediaDevices,
  startIOSPIP,
  stopIOSPIP,
  RTCPIPView,
} from 'react-native-webrtc';

const VideoCall = () => {
  const view = useRef();
  const [stream, setStream] = useState(null);
  const start = async () => {
    console.log('start');
    if (!stream) {
      try {
        const s = await mediaDevices.getUserMedia({ video: true });
        console.log(s);
        setStream(s);
      } catch (e) {
        console.error(e);
      }
    }
  };
  const startPIP = () => {
    startIOSPIP(view);
  };
  const stopPIP = () => {
    stopIOSPIP(view);
  };
  const stop = () => {
    console.log('stop');
    if (stream) {
      stream.release();
      setStream(null);
    }
  };
  let pipOptions = {
    startAutomatically: true,
    fallbackView: (
      <View style={{ height: 50, width: 50, backgroundColor: 'red' }} />
    ),
    preferredSize: {
      width: 400,
      height: 800,
    },
  };
  return (
    <>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={styles.body}>
        {stream && (
          <RTCPIPView
            ref={view}
            streamURL={stream.toURL()}
            style={styles.stream}
            iosPIP={pipOptions}
          ></RTCPIPView>
        )}
        <View style={styles.footer}>
          <Button title="Start" onPress={start} />
          <Button title="Start PIP" onPress={startPIP} />
          <Button title="Stop PIP" onPress={stopPIP} />
          <Button title="Stop" onPress={stop} />
        </View>
      </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  body: {
    backgroundColor: 'white',
    ...StyleSheet.absoluteFill,
  },
  stream: {
    flex: 1,
  },
  footer: {
    backgroundColor: 'black',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
});

export default VideoCall;
