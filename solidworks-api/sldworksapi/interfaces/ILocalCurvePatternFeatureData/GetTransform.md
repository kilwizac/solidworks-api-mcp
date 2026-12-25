---
type: method
interface: ILocalCurvePatternFeatureData
member: GetTransform
returns: MathTransform
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
---

# ILocalCurvePatternFeatureData.GetTransform

Gets the transform for the specified instance in this curve-driven component pattern feature.

## Signature

```csharp
MathTransform GetTransform(System.Int32 Instance)
```

## Parameters

- `Instance` (System.Int32): Index of one repeating element in this sketch-driven component pattern feature (see Remarks)

## Return Value

Transform

## Remarks

Valid values for Instance are 1 <= Instance <= ILocalCurvePatternFeatureData::GetPatternComponentCount.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0
