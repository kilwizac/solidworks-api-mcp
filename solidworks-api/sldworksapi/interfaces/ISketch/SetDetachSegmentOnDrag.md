---
type: method
interface: ISketch
member: SetDetachSegmentOnDrag
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [sketches]
---

# ISketch.SetDetachSegmentOnDrag

Sets the Detach Segment on Drag setting.

## Signature

```csharp
System.Boolean SetDetachSegmentOnDrag(System.Boolean Detach)
```

## Parameters

- `Detach` (System.Boolean): True to select Detach Segment on Drag, false to not

## Return Value

True if Detach Segment on Drag is set, false if not

## Remarks

Although this setting can be returned or set at any time, SOLIDWORKS sets it to false upon exiting or entering a sketch. Thus, this method is only useful if called while a sketch is active.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `ISketch.GetDetachSegmentOnDrag`
