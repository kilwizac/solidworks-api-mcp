---
type: method
interface: ILocalSketchPatternFeatureData
member: GetTransform
returns: MathTransform
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features, sketches]
---

# ILocalSketchPatternFeatureData.GetTransform

Gets the transform for the specified instance in this sketch-driven component pattern feature.

## Signature

```csharp
MathTransform GetTransform(System.Int32 Instance)
```

## Parameters

- `Instance` (System.Int32): Index of one repeating element in this local sketch-driven pattern feature (see Remarks)

## Return Value

Transform

## Remarks

Valid values for Instance are 1 <= Instance <= ILocalSketchPatternFeatureData::GetPatternComponentCount

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0
