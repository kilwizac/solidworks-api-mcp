---
type: property
interface: IMoveFaceFeatureData
member: Angle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features, geometry]
readonly: false
---

# IMoveFaceFeatureData.Angle

Gets or sets the angle for the Move Face feature.

## Signature

```csharp
System.Double Angle {get; set;}
```

## Return Value

Angle in radians at which to draft the faces

## Remarks

The property is valid only if IMoveFaceFeatureData::MoveType is swMoveFaceType_e.swMoveFaceTypeRotate.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Rotate Move Face Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Move_Face_Feature_Example_VBNET.htm)
- [Rotate Move Face Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_MoveFace_Feature_Example_VB.htm)
- [Rotate Move Face Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Move_Face_Feature_Example_CSharp.htm)
