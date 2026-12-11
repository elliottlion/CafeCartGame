//A box you can press and drag with your finger.
//
//DragTile doesn't move anything by itself. It just reports what the finger is doing, and the
//screen that uses it decides what to draw and what happens when you let go:
//  onDragStart(x, y) - the finger touched this tile
//  onDragMove(x, y)  - the finger moved (x and y are positions on the whole phone screen)
//  onDragEnd(x, y)   - the finger lifted. x and y are null if the drag got cancelled.
//  disabled          - true means it can't be dragged right now
//

import { useRef } from 'react';
import { PanResponder, View } from 'react-native';

export default function DragTile({ onDragStart, onDragMove, onDragEnd, disabled, style, children }) {
  
  const latest = useRef({});
  latest.current = { onDragStart, onDragMove, onDragEnd, disabled };

  const responder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => !latest.current.disabled,
      onMoveShouldSetPanResponder: () => !latest.current.disabled,
      //Don't let anything else steal the touch halfway through a drag
      onPanResponderTerminationRequest: () => false,

      //gesture.x0 / y0 = where the finger first touched, on the whole screen
      onPanResponderGrant: (event, gesture) => latest.current.onDragStart?.(gesture.x0, gesture.y0),
      //gesture.moveX / moveY = where the finger is now
      onPanResponderMove: (event, gesture) => latest.current.onDragMove?.(gesture.moveX, gesture.moveY),
      //If the finger never moved, moveX is 0, so fall back to where it started
      onPanResponderRelease: (event, gesture) =>
        latest.current.onDragEnd?.(gesture.moveX || gesture.x0, gesture.moveY || gesture.y0),
      //Something else (like a popup) interrupted the drag
      onPanResponderTerminate: () => latest.current.onDragEnd?.(null, null),
    })
  ).current;

  return (
    <View style={style} {...responder.panHandlers}>
      {children}
    </View>
  );
}
