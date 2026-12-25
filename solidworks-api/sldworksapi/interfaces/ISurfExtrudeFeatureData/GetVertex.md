---
type: method
interface: ISurfExtrudeFeatureData
member: GetVertex
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features, geometry]
---

# ISurfExtrudeFeatureData.GetVertex

Gets the end condition vertex in the forward or reverse direction for this extruded surface.

## Signature

```csharp
System.Object GetVertex(System.Boolean Forward)
```

## Parameters

- `Forward` (System.Boolean): True gets the vertex in the forward direction, false gets it in the reverse direction

## Return Value

End condition vertex

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `ISurfExtrudeFeatureData.SetVertex`
- `ISurfExtrudeFeatureData.IGetVertex`
- `ISurfExtrudeFeatureData.ISetVertex`
