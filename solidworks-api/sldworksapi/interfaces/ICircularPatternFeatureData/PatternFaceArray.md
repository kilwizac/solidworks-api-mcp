---
type: property
interface: ICircularPatternFeatureData
member: PatternFaceArray
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
readonly: false
---

# ICircularPatternFeatureData.PatternFaceArray

Gets or sets the list of faces to pattern for this circular pattern feature.

## Signature

```csharp
System.Object PatternFaceArray {get; set;}
```

## Return Value

Array of faces to pattern

## Remarks

This property is valid only if ICircularPatternFeatureData::BodyPattern is false.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ICircularPatternFeatureData.GetPatternFaceCount`
- `ICircularPatternFeatureData.IGetPatternFaceArray`
- `ICircularPatternFeatureData.ISetPatternFaceArray`
