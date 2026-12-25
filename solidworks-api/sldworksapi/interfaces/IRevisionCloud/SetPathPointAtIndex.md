---
type: method
interface: IRevisionCloud
member: SetPathPointAtIndex
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [dimensions]
---

# IRevisionCloud.SetPathPointAtIndex

Sets the specified coordinates of a point at the specified index on the path of this revision cloud annotation.

## Signature

```csharp
System.Boolean SetPathPointAtIndex(System.Int32 Index, System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `Index` (System.Int32): Index of an existing point on the path of this revision cloud annotation; -1 if creating a new point (see Remarks)
- `X` (System.Double): x coordinate of the point
- `Y` (System.Double): y coordinate of the point
- `Z` (System.Double): z coordinate of the point

## Return Value

True if successful, false if not

## Remarks

To get the range of values for Index, call IRevisionCloud::GetPathPointCount to get the total number of points on the path of this revision cloud annotation.

You can create a new path point by calling this method, setting Index to -1. You can create new path points any time after IDrawingDoc::InsertRevisionCloud or IDrawingDoc::IInsertRevisionCloud is called. You cannot create new path points after IRevisionCloud::Finalize is called.

You can call this method at any time to change the position of existing path points.

## Availability

SOLIDWORKS 2013 SP0 and later

## Examples

- [IRevisionCloud](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IRevisionCloud.html)

## See Also

- `IRevisionCloud.GetPathPointAtIndex`
- `IRevisionCloud.IGetPathPointAtIndex`
