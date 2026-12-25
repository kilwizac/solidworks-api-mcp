---
type: event
interface: DMouseEvents_MouseMoveNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents]
---

# DMouseEvents_MouseMoveNotifyEventHandler

Fired when the mouse pointer is moved.

## Signature

```csharp
public delegate System.Int32 DMouseEvents_MouseMoveNotifyEventHandler(System.Int32 X, System.Int32 Y, System.Int32 WParam)
```

## Parameters

- `X` (System.Int32): x coordinate of the pointer in the window space
- `Y` (System.Int32): y coordinate of the pointer in the window space
- `WParam` (System.Int32): Data about the state of the keyboard at the time the event was sent; see MSDN for details on how to decode this data

## Remarks

If developing a C++ application, use swMouseMoveNotify to register for this notification.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0
