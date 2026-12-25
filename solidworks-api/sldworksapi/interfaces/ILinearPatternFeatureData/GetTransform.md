---
type: method
interface: ILinearPatternFeatureData
member: GetTransform
returns: MathTransform
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# ILinearPatternFeatureData.GetTransform

Gets the transform for the specified instance of this linear pattern feature.

## Signature

```csharp
MathTransform GetTransform(System.Int32 Instance)
```

## Parameters

- `Instance` (System.Int32): Index of one repeating element in this pattern (see Remarks)

## Return Value

Transform

## Remarks

1 <= Instance <= (ILinearPatternFeatureData::D1TotalInstances + ILinearPatternFeatureData::D2TotalInstances)

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## See Also

- `ILinearPatternFeatureData.SkippedItemArray`
