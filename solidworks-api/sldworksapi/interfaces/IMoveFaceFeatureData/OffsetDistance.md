---
type: property
interface: IMoveFaceFeatureData
member: OffsetDistance
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features, geometry]
readonly: false
---

# IMoveFaceFeatureData.OffsetDistance

Gets or sets the offset distance of this translated Move Face feature that has an end condition of Offset From Surface.

## Signature

```csharp
System.Double OffsetDistance {get; set;}
```

## Return Value

Offset distance of this translated Move Face feature that has an end condition of Offset From Surface (see Remarks)

## Remarks

For all other end conditions, use IMoveFaceFeatureData::Distance to get or set the offset distance of a translated Move Face feature.

To find out the type of:
- Move Face feature, use IMoveFaceFeatureData::MoveType.
- end condition, use IMoveFaceFeatureData::EndCondition.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Translate Move Face Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Translate_Move_Face_Feature_Example_CSharp.htm)
- [Translate Move Face Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Translate_Move_Face_Feature_Example_VBNET.htm)
- [Translate Move Face Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Translate_Move_Face_Feature_Example_VB.htm)
