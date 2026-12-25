---
type: method
interface: ILocalLinearPatternFeatureData
member: GetTransform
returns: MathTransform
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# ILocalLinearPatternFeatureData.GetTransform

Gets the transform for the specified instance of this linear component pattern feature.

## Signature

```csharp
MathTransform GetTransform(System.Int32 Instance)
```

## Parameters

- `Instance` (System.Int32): Index of one repeating element in this pattern (see Remarks)

## Return Value

Transform

## Remarks

1 <= Instance <= (ILocalLinearPatternFeatureData::D1TotalInstances + ILocalLinearPatternFeatureData::D2TotalInstances)

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## See Also

- `ILocalLinearPatternFeatureData.SkippedItemArray`
