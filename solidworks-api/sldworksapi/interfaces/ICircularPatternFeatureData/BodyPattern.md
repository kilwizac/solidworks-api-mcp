---
type: property
interface: ICircularPatternFeatureData
member: BodyPattern
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP4
categories: [features, geometry]
readonly: false
---

# ICircularPatternFeatureData.BodyPattern

Gets or sets whether to base this circular pattern feature on bodies and structure systems or features and faces.

## Signature

```csharp
System.Boolean BodyPattern {get; set;}
```

## Return Value

True for bodies and structure systems, false for features and faces

## Remarks

If this property is:
- True, use ICircularPatternFeatureData::PatternBodyArray to specify the bodies to pattern and ICircularPatternFeatureData::StructureSystemToPatternArray to specify the structure systems to pattern.
- False, use ICircularPatternFeatureData::PatternFaceArray or ICircularPatternFeatureData::PatternFeatureArray to specify the face or feature to pattern.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2015 SP4, Revision Number 23.4

## See Also

- `ICircularPatternFeatureData.PatternElement`
- `ICircularPatternFeatureData.IGetPatternBodyArray`
- `ICircularPatternFeatureData.IGetPatternFaceArray`
- `ICircularPatternFeatureData.IGetPatternFeatureArray`
- `ICircularPatternFeatureData.ISetPatternBodyArray`
- `ICircularPatternFeatureData.ISetPatternFaceArray`
- `ICircularPatternFeatureData.ISetPatternFeatureArray`
