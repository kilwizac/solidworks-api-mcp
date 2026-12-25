---
type: method
interface: IChamferFeatureData2
member: SetVertexChamferDistance
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
---

# IChamferFeatureData2.SetVertexChamferDistance

Sets the vertex chamfer distance.

## Signature

```csharp
void SetVertexChamferDistance(System.Int32 Side, System.Double Distance)
```

## Parameters

- `Side` (System.Int32): Feature direction (see Remarks)
- `Distance` (System.Double): Vertex chamfer distance

## Remarks

There are three edges of a vertex. Set the Side parameter to 0, 1, or 2 to specify the edge. The Side parameter is relevant only for vertex-type chamfers.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IChamferFeatureData2.GetVertexChamferDistance`
