import SocketIOClient from 'socket.io-client';

import {
  mediaDevices,
  RTCIceCandidate,
  RTCPeerConnection,
  RTCSessionDescription,
} from 'react-native-webrtc';
import { useEffect, useRef, useState } from 'react';
import InCallManager from 'react-native-incall-manager';

const useWebRtc = (otherUserId, setType) => {
  //stream of local user - means ours
  const [localStream, setLocalStream] = useState(null);

  //when a call is connceted, the vide stream from  the receiver is appended to this in the stream
  const [remoteStream, setRemoteStream] = useState(null);

  const [localMicOn, setLocalMicOn] = useState(true);
  const [localWebcamOn, setLocalWebcamOn] = useState(true);

  const [callerId] = useState(
    Math.floor(100000 + Math.random() * 900000).toString(),
  );

  //This establishes your websocket connection
  const socket = SocketIOClient('http://192.168.52.9:3500', {
    transports: ['websocket'],
    query: {
      callerId,
    },
  });

  //This creates an WebRTC Peer Connection, which will be used to set local/remote descriptions and offers.
  const peerConnection = useRef(
    new RTCPeerConnection({
      iceServers: [
        {
          urls: 'stun:stun.l.google.com:19302',
        },
        {
          urls: 'stun:stun1.l.google.com:19302',
        },
        {
          urls: 'stun:stun2.l.google.com:19302',
        },
      ],
    }),
  );

  let remoteRTCMessage = useRef(null);

  useEffect(() => {
    socket.on('newCall', data => {
      remoteRTCMessage.current = data.rtcMessage;
      otherUserId.current = data.callerId;
      setType('INCOMING_CALL');
    });

    socket.on('callAnswered', data => {
      //When Alice gets Bob's session description, she sets that as the remote description with "setRemoteDescription" method.

      remoteRTCMessage.current = data.rtcMessage;
      peerConnection.current.setRemoteDescription(
        new RTCSessionDescription(remoteRTCMessage.current),
      );

      setType('WEBRTC_ROOM');
    });

    socket.on('ICEcandidate', data => {
      let message = data.rtcMessage;

      //when Bob gets a candidate message from Alice, he calls "addIceCandidate" to add the candidate to the remote peer description.
      if (peerConnection.current) {
        peerConnection?.current
          .addIceCandidate(new RTCIceCandidate(message.candidate))
          .then(data => {
            console.log('SUCCESS', data);
          })
          .catch(err => {
            console.log('Error', err);
          });
      }
    });

    let isFront = false;

    // The MediaDevices interface allows you to access connected media inputs such as cameras and microphones.
    // We ask the user for permission to access those media inputs by invoking the mediaDevices.getUserMedia() method.

    mediaDevices.enumerateDevices().then(sourceInfos => {
      let videoSourceId;

      for (let i = 0; i < sourceInfos.length; i++) {
        const sourceInfo = sourceInfos[i];
        if (
          sourceInfo.kind === 'videoInput' &&
          sourceInfo.facing === (isFront ? 'user' : 'environment')
        ) {
          videoSourceId = sourceInfo.deviceId;
        }
      }

      mediaDevices
        .getUserMedia({
          audio: true,
          video: {
            mandatory: {
              minWidth: 500,
              minHeight: 300,
              minFrameRate: 30,
            },
            facingMode: isFront ? 'user' : 'environment',
            optional: videoSourceId ? [{ sourceId: videoSourceId }] : [],
          },
        })
        .then(stream => {
          //Get local stream!
          setLocalStream(stream);

          //setup stream listening
          peerConnection.current.addStream(stream);
        })
        .catch(error => {
          console.log('error while getting usermedia', error);
        });
    });

    peerConnection.current.onaddstream = event => {
      setRemoteStream(event.stream);
    };

    //set ice handling
    peerConnection.current.onicecandidate = event => {
      if (event.candidate) {
        sendICEcandidate({
          calleeId: otherUserId.current,
          rtcMessage: {
            label: event.candidate.sdpMLineIndex,
            id: event.candidate.sdpMid,
            candidate: event.candidate.candidate,
          },
        });
      } else {
        console.log('End of candidates.');
      }
    };

    return () => {
      socket.off('newCall');
      socket.off('callAnswered');
      socket.off('ICEcandidate');
    };
  }, []);

  useEffect(() => {
    InCallManager.start();
    InCallManager.setKeepScreenOn(true);
    InCallManager.setForceSpeakerphoneOn(true);

    return () => {
      InCallManager.stop();
    };
  }, []);

  async function processCall() {
    //1. Alice runs the "createOffer" method for getting sdp
    const sessionDescription = await peerConnection.current.createOffer();

    //2. Alice sets the local description using "setLocalDescription"
    await peerConnection.current.setLocalDescription(sessionDescription);

    //3. Send this session description to Bob using socket
    sendCall({
      calleId: otherUserId.current,
      rtcMessage: sessionDescription,
    });
  }

  async function processAccept(params) {
    //4. Bob sets the description, Alice sent him as the remote description using "setRemoteDescription"
    peerConnection.current.setRemoteDescription(
      new RTCSessionDescription(remoteRTCMessage.current),
    );

    //5. Bob runs the "createAnswer" method
    const sessionDescription = await peerConnection.current.createAnswer();

    //6. Bob sets that as the local description and sends it to Alice
    await peerConnection.current.setLocalDescription(sessionDescription);

    answerCall({
      callerId: otherUserId.current,
      rtcMessage: sessionDescription,
    });
  }

  function answerCall(data) {
    socket.emit('answerCall', data);
  }

  function sendCall(data) {
    socket.emit('call', data);
  }

  function sendICEcandidate(data) {
    socket.emit('ICEcandidate', data);
  }

  // Switch Camera
  function switchCamera() {
    localStream.getVideoTracks().forEach(track => {
      track._switchCamera();
    });
  }

  //Enable/Diasble Camera
  function toggleCamera() {
    localWebcamOn ? setLocalWebcamOn(false) : setLocalWebcamOn(true);
    localStream.getVideoTracks().forEach(track => {
      localWebcamOn ? (track.enabled = false) : (track.enabled = true);
    });
  }

  function toggleMic() {
    localMicOn ? setLocalMicOn(false) : setLocalMicOn(true);
    localStream.getVideoTracks().forEach(track => {
      localMicOn ? (track.enabled = false) : (track.enabled = true);
    });
  }

  //Destroy WebRtc Connection
  function leave() {
    peerConnection.current.close();
    setLocalStream(null);
    setType('JOIN');
  }

  return {
    socket,
    localStream,
    remoteStream,
    processCall,
    processAccept,
    answerCall,
    sendCall,
    localMicOn,
    localWebcamOn,
    switchCamera,
    toggleCamera,
    toggleMic,
    leave,
  };
};

export default useWebRtc;
