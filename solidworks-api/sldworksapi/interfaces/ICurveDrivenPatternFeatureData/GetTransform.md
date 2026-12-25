---
type: method
interface: ICurveDrivenPatternFeatureData
member: GetTransform
returns: MathTransform
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# ICurveDrivenPatternFeatureData.GetTransform

Gets the transform for the specified instance of this curve-driven pattern feature.

## Signature

```csharp
MathTransform GetTransform(System.Int32 Instance)
```

## Parameters

- `Instance` (System.Int32): Index of one repeating element in this pattern (see Remarks)

## Return Value

Transform

## Remarks

1 <= Instance <= (ICurveDrivenPatternFeatureData::D1InstanceCount + ICurveDrivenPatternFeatureData::D2InstanceCount)

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## See Also

- `ICurveDrivenPatternFeatureData.SkippedItemArray`
