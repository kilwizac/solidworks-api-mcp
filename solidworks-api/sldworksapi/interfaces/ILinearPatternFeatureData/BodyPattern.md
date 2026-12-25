---
type: property
interface: ILinearPatternFeatureData
member: BodyPattern
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP4
categories: [features, geometry]
readonly: false
---

# ILinearPatternFeatureData.BodyPattern

Gets or sets whether to base this linear pattern feature on bodies and structure systems or features and faces.

## Signature

```csharp
System.Boolean BodyPattern {get; set;}
```

## Return Value

True for bodies and structure systems, false for features and faces

## Remarks

If this property is:
- True, use ILinearPatternFeatureData::PatternBodyArray to specify the bodies to pattern and ILinearPatternFeatureData::StructureSystemToPatternArray to specify the structure systems to pattern.
- False, use ILinearPatternFeatureData::PatternFaceArray or ILinearPatternFeatureData::PatternFeatureArray to specify the face or feature to pattern.

## Availability

SOLIDWORKS 2015 SP4, Revision Number 23.4

## Examples

- [Change Linear Pattern (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Linear_Pattern_Example_CSharp.htm)
- [Change Linear Pattern (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Linear_Pattern_Example_VBNET.htm)
- [Change Linear Pattern (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Linear_Pattern_Example_VB.htm)

## See Also

- `ILinearPatternFeatureData.PatternElement`
- `ILinearPatternFeatureData.IGetPatternBodyArray`
- `ILinearPatternFeatureData.IGetPatternFaceArray`
- `ILinearPatternFeatureData.IGetPatternFeatureArray`
- `ILinearPatternFeatureData.ISetPatternBodyArray`
- `ILinearPatternFeatureData.ISetPatternFaceArray`
- `ILinearPatternFeatureData.ISetPatternFeatureArray`
