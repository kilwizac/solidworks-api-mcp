---
type: event
interface: DAssemblyDocEvents_ComponentMoveNotify2EventHandler
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [assemblies]
---

# DAssemblyDocEvents_ComponentMoveNotify2EventHandler

Post-notification that is sent when a user releases the mouse button indicating that the components have been moved to the desired destination.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_ComponentMoveNotify2EventHandler(ref System.Object Components)
```

## Parameters

- `Components` (System.Object): Array of IComponent2s

## Remarks

If developing a C++ application, use swAssemblyComponentMoveNotify to register for this notification.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0
