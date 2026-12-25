---
type: property
interface: IMoveFaceFeatureData
member: Distance
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features, geometry]
readonly: false
---

# IMoveFaceFeatureData.Distance

Gets or sets the offset distance of this offset or translated Move Face feature.

## Signature

```csharp
System.Double Distance {get; set;}
```

## Return Value

Offset distance of this offset or translated Move Face feature (see Remarks)

## Remarks

To find out whether the Move Face feature was offset or translated, use IMoveFaceFeatureData::MoveType.

If setting the offset distance of a translated Move Face feature that has an end condition of Offset From Surface, then use IMoveFaceFeatureData::OffsetDistance. For all other end conditions, use IMoveFaceFeatureData::Distance to set the offset distance.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Translate Move Face Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Translate_Move_Face_Feature_Example_CSharp.htm)
- [Translate Move Face Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Translate_Move_Face_Feature_Example_VBNET.htm)
- [Translate Move Face Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Translate_Move_Face_Feature_Example_VB.htm)
