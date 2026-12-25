---
type: event
interface: DMouseEvents_MouseNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents]
---

# DMouseEvents_MouseNotifyEventHandler

Fired whenever a mouse event occurs.

## Signature

```csharp
public delegate System.Int32 DMouseEvents_MouseNotifyEventHandler(System.Int32 Message, System.Int32 WParam, System.Int32 LParam)
```

## Parameters

- `Message` (System.Int32): Message to be sent
- `WParam` (System.Int32): Additional message_dependent information
- `LParam` (System.Int32): X, Y in a packed long requiring unpacking; see GET_X_LPARAM and GET_Y_LPARAM in MSDN for details on how to unpack LParam

## Remarks

If developing a C++ application, use swMouseNotify to register for this notification.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Example on the help page of DMouseEvents_MouseNotifyEventHandler](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.DMouseEvents_MouseNotifyEventHandler.html)
