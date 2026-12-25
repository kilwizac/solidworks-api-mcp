---
type: method
interface: ITablePatternFeatureData
member: GetTransform
returns: MathTransform
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# ITablePatternFeatureData.GetTransform

Gets the transform for the specified repeating element in this table-driven pattern feature.

## Signature

```csharp
MathTransform GetTransform(System.Int32 Instance)
```

## Parameters

- `Instance` (System.Int32): Index of one repeating element in the pattern (see Remarks)

## Return Value

Transform

## Remarks

1 <= Instance <= ITablePatternFeatureData::GetPointCount

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
