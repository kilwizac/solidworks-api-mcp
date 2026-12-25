---
type: event
interface: DModelViewEvents_RepaintNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [ui]
---

# DModelViewEvents_RepaintNotifyEventHandler

Pre-notifies the user program when a view is about to be repainted and returns the paint type.

## Signature

```csharp
public delegate System.Int32 DModelViewEvents_RepaintNotifyEventHandler(System.Int32 paintType)
```

## Parameters

- `paintType` (System.Int32): Valid paint type as defined in swRepaintTypes_e (only the first two types are supported)

## Remarks

Returns S_false to stop from proceeding with the action that caused the notification. This also prevents sending the IModelView BufferSwapNotify event.

If developing a C++ application, use swViewBufferSwapNotify to register for this notification.

## Availability

SoidWorks 2001Plus FCS, Revision Number 10.0
