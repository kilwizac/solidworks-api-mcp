---
type: event
interface: DAssemblyDocEvents_FlipLoopNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [assemblies]
---

# DAssemblyDocEvents_FlipLoopNotifyEventHandler

Notifies your program when a loop flips.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_FlipLoopNotifyEventHandler(System.Object TheLoop, System.Object TheEdge)
```

## Parameters

- `TheLoop` (System.Object): Loop that was flipped
- `TheEdge` (System.Object): Edge about which the loop was flipped

## Remarks

If developing a C++ application, use swAssemblyFlipLoopNotify to register for this notification.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0
