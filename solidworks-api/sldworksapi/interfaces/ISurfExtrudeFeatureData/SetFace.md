---
type: method
interface: ISurfExtrudeFeatureData
member: SetFace
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features, geometry]
---

# ISurfExtrudeFeatureData.SetFace

Sets the end condition face for this extruded surface in the forward or reverse direction.

## Signature

```csharp
void SetFace(System.Boolean Forward, System.Object Face)
```

## Parameters

- `Forward` (System.Boolean): True sets the end condition face in the forward direction, false sets it in the reverse direction
- `Face` (System.Object): End condition face

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `ISurfExtrudeFeatureData.ISetFace`
- `ISurfExtrudeFeatureData.GetFace`
- `ISurfExtrudeFeatureData.IGetFace`
