---
type: method
interface: ISurfExtrudeFeatureData
member: SetVertex
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features, geometry]
---

# ISurfExtrudeFeatureData.SetVertex

Sets the end condition vertex in the forward or reverse direction for this extruded surface.

## Signature

```csharp
void SetVertex(System.Boolean Forward, System.Object Vtx)
```

## Parameters

- `Forward` (System.Boolean): True sets the vertex in the forward direction, false sets it in the reverse direction
- `Vtx` (System.Object): End condition vertex

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `ISurfExtrudeFeatureData.ISetVertex`
- `ISurfExtrudeFeatureData.GetVertex`
- `ISurfExtrudeFeatureData.IGetVertex`
