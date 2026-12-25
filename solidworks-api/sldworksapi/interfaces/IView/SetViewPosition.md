---
type: method
interface: IView
member: SetViewPosition
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2026 SP0
categories: [drawings, ui]
---

# IView.SetViewPosition

Moves this drawing view.

## Signature

```csharp
System.Boolean SetViewPosition(System.Object Position, System.Boolean MoveChildViews)
```

## Parameters

- `Position` (System.Object): Array of two doubles giving the new x,y position of this drawing view relative to the sheet origin (see Remarks)
- `MoveChildViews` (System.Boolean): True to also move child views, false to not

## Return Value

True if view position successfully set, false if not

## Remarks

Take careful note of view alignments when specifying Position. Any view alignments that might affect this view are handled the same way as if you were using the SOLIDWORKS Design user interface to draw the view to move it. If this view is aligned with another view, it will only be allowed to move along the alignment vector.

## Availability

SOLIDWORKS 2026 FCS, Revision Number 34

## See Also

- `DDrawingDocEvents_ViewPositionChangeNotifyEventHandler`
- `IView.Position`
