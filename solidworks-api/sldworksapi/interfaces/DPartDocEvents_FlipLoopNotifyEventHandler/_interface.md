---
type: event
interface: DPartDocEvents_FlipLoopNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [parts]
---

# DPartDocEvents_FlipLoopNotifyEventHandler

Fired when a loop is flipped.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_FlipLoopNotifyEventHandler(System.Object TheLoop, System.Object TheEdge)
```

## Parameters

- `TheLoop` (System.Object): Loop that was flipped
- `TheEdge` (System.Object): Edge about which the loop was flipped

## Remarks

If developing a C++ application, use swPartFlipLoopNotify to register for this notification.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0
