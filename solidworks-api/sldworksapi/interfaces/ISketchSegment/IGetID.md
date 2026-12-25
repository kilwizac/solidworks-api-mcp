---
type: method
interface: ISketchSegment
member: IGetID
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [sketches]
---

# ISketchSegment.IGetID

Gets the ID for this sketch segment.

## Signature

```csharp
System.Int32 IGetID()
```

## Return Value

Array with two longs or integers (see Long vs. Integer) identifying this sketch segment ID

## Remarks

The ID of the sketch segment:
- is an ordered pair (i1, i2). For the specific sketch segment type, for example, line, arc, spline, and so on), the combination of these two numbers is always unique within a specific sketch.
- cannot be assigned by applications or users.
- is not the same as a persistent reference ID.

Each entity within a specific sketch has a unique ID. However, a sketch line may have the same ID values as a sketch arc within the same sketch. Likewise, in a second sketch, you may find a different sketch element with the same ID Therefore, your application must keep track of:
- sketch element type (that is, point, line, arc, spline, and so on)
- owning sketch name
- sketch element id to uniquely identify a sketched item

You can determine the sketch element type by using ISketchSegment::GetType.

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `ISketchSegment.GetID`
