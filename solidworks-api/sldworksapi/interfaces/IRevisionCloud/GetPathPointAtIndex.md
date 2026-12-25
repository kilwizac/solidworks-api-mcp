---
type: method
interface: IRevisionCloud
member: GetPathPointAtIndex
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [dimensions]
---

# IRevisionCloud.GetPathPointAtIndex

Gets the coordinates of a point with the specified index on the path of this revision cloud annotation.

## Signature

```csharp
System.Object GetPathPointAtIndex(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index of a point on the path of this revision cloud annotation (see Remarks)

## Return Value

Array of doubles of the x, y, and z coordinates of a point on the path of this revision cloud annotation

## Remarks

To get the range of values for Index, call IRevisionCloud::GetPathPointCount to get the total number of points on the path of this revision cloud annotation.

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## See Also

- `IRevisionCloud.IGetPathPointAtIndex`
- `IRevisionCloud.SetPathPointAtIndex`
