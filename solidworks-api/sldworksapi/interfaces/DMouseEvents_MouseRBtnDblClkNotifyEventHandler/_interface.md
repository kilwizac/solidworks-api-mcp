---
type: event
interface: DMouseEvents_MouseRBtnDblClkNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents]
---

# DMouseEvents_MouseRBtnDblClkNotifyEventHandler

Fired when the right-mouse button is double-clicked.

## Signature

```csharp
public delegate System.Int32 DMouseEvents_MouseRBtnDblClkNotifyEventHandler(System.Int32 X, System.Int32 Y, System.Int32 WParam)
```

## Parameters

- `X` (System.Int32): x coordinate of the pointer in the window space
- `Y` (System.Int32): y coordinate of the pointer in the window space
- `WParam` (System.Int32): Data about the state of the keyboard at the time the event was sent; see MSDN for details on how to decode this data

## Remarks

If developing a C++ application, use swMouseRBtnDblClkNotify to register for this notification.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0
