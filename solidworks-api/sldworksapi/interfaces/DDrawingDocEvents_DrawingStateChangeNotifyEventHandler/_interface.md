---
type: event
interface: DDrawingDocEvents_DrawingStateChangeNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2025 SP0
categories: [drawings]
---

# DDrawingDocEvents_DrawingStateChangeNotifyEventHandler

Fired when a drawing's state changes.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_DrawingStateChangeNotifyEventHandler(System.Int16 PreviousState, System.Int16 newState)
```

## Parameters

- `PreviousState` (System.Int16): Previous state as defined by swDrawingMode_e
- `newState` (System.Int16): New state as defined by swDrawingMode_e

## Remarks

If developing a C++ application, use swDrawingDrawingStateChangeNotify to register for this notification.

## Availability

SOLIDWORKS 2025 FCS, Revision Number 33
