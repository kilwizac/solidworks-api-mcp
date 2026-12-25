---
type: method
interface: ISketch
member: GetDetachSegmentOnDrag
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [sketches]
---

# ISketch.GetDetachSegmentOnDrag

Gets the Detach Segment on Drag setting.

## Signature

```csharp
System.Boolean GetDetachSegmentOnDrag()
```

## Return Value

True if Detach Segment on Drag is selected, false if not

## Remarks

Although this setting can be returned or set at any time, SOLIDWORKS sets it to false upon exiting or entering a sketch. Thus, this method is only useful if called while a sketch is active.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `ISketch.SetDetachSegmentOnDrag`
