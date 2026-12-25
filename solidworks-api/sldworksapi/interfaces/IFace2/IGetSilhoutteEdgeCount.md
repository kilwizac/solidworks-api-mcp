---
type: method
interface: IFace2
member: IGetSilhoutteEdgeCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IFace2.IGetSilhoutteEdgeCount

Gets the number of silhouette edges for this face.

## Signature

```csharp
System.Int32 IGetSilhoutteEdgeCount(ref System.Double Root, ref System.Double Normal)
```

## Parameters

- `Root` (System.Double): Array of doubles defining the root point
- `Normal` (System.Double): Array of doubles defining the direction vector

## Return Value

Number of silhouette edges

## Remarks

This method calculates the number of edges returned by IFace2::IGetSilhoutteEdges for a given vector root point (root) and a vector direction (normal). Call this method before calling IFace2::IGetSilhoutte.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IFace2.GetSilhoutteEdgesVB`
