---
type: method
interface: ISurfExtrudeFeatureData
member: IGetFace
returns: Face2
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features, geometry]
---

# ISurfExtrudeFeatureData.IGetFace

Gets the end condition face for this extruded surface in the forward or reverse direction.

## Signature

```csharp
Face2 IGetFace(System.Boolean Forward)
```

## Parameters

- `Forward` (System.Boolean): True gets the end condition face in the forward direction, false gets it in the reverse direction

## Return Value

End condition face

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `ISurfExtrudeFeatureData.GetFace`
- `ISurfExtrudeFeatureData.ISetFace`
- `ISurfExtrudeFeatureData.SetFace`
