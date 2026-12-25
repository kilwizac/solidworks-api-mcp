---
type: event
interface: DDrawingDocEvents_SketchSolveNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [drawings, sketches]
---

# DDrawingDocEvents_SketchSolveNotifyEventHandler

Fired whenever the sketch is solved; for example, when dragging a sketch entity, adding or editing relations, changing dimensions, and so on. This event returns the name of the sketch feature being updated.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_SketchSolveNotifyEventHandler(System.String featName)
```

## Parameters

- `featName` (System.String): Name of sketch feature being updated

## Remarks

Pressing the Ctrl+Q keys rebuilds drawing sketches (IView::GetSketch or IView::IGetSketch), which causes this event to fire.

If developing a C++ application, use swDrawingSketchSolveNotify to register for this notification.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0
