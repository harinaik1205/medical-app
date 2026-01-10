import React, { useState, useRef } from 'react';
import {
  Button,
  SafeAreaView,
  StyleSheet,
  View,
  StatusBar,
  Platform,
} from 'react-native';
import {
  mediaDevices,
  startIOSPIP,
  stopIOSPIP,
  RTCView,
} from 'react-native-webrtc';

// Only import RTCPIPView on iOS
let RTCPIPView;
if (Platform.OS === 'ios') {
  RTCPIPView = require('react-native-webrtc').RTCPIPView;
}

const DemoApp = () => {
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
    if (Platform.OS === 'ios') {
      startIOSPIP(view);
    }
  };

  const stopPIP = () => {
    if (Platform.OS === 'ios') {
      stopIOSPIP(view);
    }
  };

  const stop = () => {
    console.log('stop');
    if (stream) {
      stream.release();
      setStream(null);
    }
  };

  const pipOptions = {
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
        {stream && Platform.OS === 'ios' && RTCPIPView && (
          <RTCPIPView
            ref={view}
            streamURL={stream.toURL()}
            style={styles.stream}
            iosPIP={pipOptions}
          />
        )}
        {stream && Platform.OS === 'android' && (
          <RTCView
            streamURL={stream.toURL()}
            style={styles.stream}
            objectFit="cover"
            mirror={true}
          />
        )}
        <View style={styles.footer}>
          <Button title="Start" onPress={start} />
          {Platform.OS === 'ios' && (
            <>
              <Button title="Start PIP" onPress={startPIP} />
              <Button title="Stop PIP" onPress={stopPIP} />
            </>
          )}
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

export default DemoApp;
