---
type: method
interface: ISurfExtrudeFeatureData
member: ISetVertex
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features, geometry]
---

# ISurfExtrudeFeatureData.ISetVertex

Sets the end condition vertex in the forward or reverse direction for this extruded surface.

## Signature

```csharp
void ISetVertex(System.Boolean Forward, Vertex Vtx)
```

## Parameters

- `Forward` (System.Boolean): True sets the vertex in the forward direction, false sets it in the reverse direction
- `Vtx` (Vertex): End condition vertex

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `ISurfExtrudeFeatureData.SetVertex`
- `ISurfExtrudeFeatureData.GetVertex`
- `ISurfExtrudeFeatureData.IGetVertex`
