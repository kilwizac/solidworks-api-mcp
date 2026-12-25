---
type: method
interface: IWeldmentTrimExtendFeatureData
member: GetTrimmingBoundaryCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
---

# IWeldmentTrimExtendFeatureData.GetTrimmingBoundaryCount

Gets the number of trimming boundaries.

## Signature

```csharp
System.Int32 GetTrimmingBoundaryCount()
```

## Return Value

Number of trimming boundaries

## Remarks

Only end-trim corner types (swEndConditionTrim) can have multiple boundaries. Use IWeldmentTrimExtendFeatureData::CornerType to determine the type of corner.

Call this method before calling IWeldmentTrimExtendFeaturedata::IGetTrimmingBoundary

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IWeldmentTrimExtendFeatureData.GetTrimmingBoundary`
- `IWeldmentTrimExtendFeatureData.ISetTrimmingBoundary`
- `IWeldmentTrimExtendFeatureData.SetTrimmingBoundary`
