---
type: property
interface: ICurveDrivenPatternFeatureData
member: PatternFeatureArray
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# ICurveDrivenPatternFeatureData.PatternFeatureArray

Gets or sets the list of features to include in this curve-driven feature pattern.

## Signature

```csharp
System.Object PatternFeatureArray {get; set;}
```

## Return Value

Array of features

## Remarks

This property is valid only if ICurveDrivenPatternFeatureData::BodyPattern is false.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ICurveDrivenPatternFeatureData.GetPatternFeatureCount`
- `ICurveDrivenPatternFeatureData.IGetPatternFeatureArray`
- `ICurveDrivenPatternFeatureData.ISetPatternFeatureArray`
