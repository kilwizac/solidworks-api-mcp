---
type: property
interface: IMoveFaceFeatureData
member: EndCondition
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features, geometry]
readonly: false
---

# IMoveFaceFeatureData.EndCondition

Gets the end condition for this translated Move Face feature.

## Signature

```csharp
System.Int32 EndCondition {get; set;}
```

## Return Value

End condition as defined in swEndConditions_e

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Translate Move Face Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Translate_Move_Face_Feature_Example_CSharp.htm)
- [Translate Move Face Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Translate_Move_Face_Feature_Example_VBNET.htm)
- [Translate Move Face Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Translate_Move_Face_Feature_Example_VB.htm)

## See Also

- `IMoveFaceFeatureData.GetEndConditionEntity`
- `IMoveFaceFeatureData.SetEndConditionEntity`
- `IMoveFaceFeatureData.Distance`
- `IMoveFaceFeatureData.OffsetDistance`
