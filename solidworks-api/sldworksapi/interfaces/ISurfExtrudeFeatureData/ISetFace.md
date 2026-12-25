---
type: method
interface: ISurfExtrudeFeatureData
member: ISetFace
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features, geometry]
---

# ISurfExtrudeFeatureData.ISetFace

Sets the end condition face for this extruded surface in the forward or reverse direction.

## Signature

```csharp
void ISetFace(System.Boolean Forward, Face2 Face)
```

## Parameters

- `Forward` (System.Boolean): True sets the end condition face in the forward direction, false sets it in the reverse direction
- `Face` (Face2): End condition face

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `ISurfExtrudeFeatureData.SetFace`
- `ISurfExtrudeFeatureData.GetFace`
- `ISurfExtrudeFeatureData.IGetFace`
