---
type: event
interface: DAssemblyDocEvents_SketchSolveNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [assemblies, sketches]
---

# DAssemblyDocEvents_SketchSolveNotifyEventHandler

Fired whenever the sketch is solved; for example, when dragging a sketch entity, adding or editing relations, changing dimensions, and so on.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_SketchSolveNotifyEventHandler(System.String featName)
```

## Parameters

- `featName` (System.String): Name of the sketch feature being updated

## Remarks

If developing a C++ application, use swAssemblySketchSolveNotify to register for this notification.

This event returns the name of the sketch feature being updated.

Pressing the Ctrl+Q keys in an assembly-level sketch does not always result in a sketch being solved. A sketch is only solved if it needs to be updated. If the sketch is not solved, then this event is not fired.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0
