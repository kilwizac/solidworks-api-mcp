---
type: method
interface: IWeldmentTrimExtendFeatureData
member: GetTrimmingBoundary
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
---

# IWeldmentTrimExtendFeatureData.GetTrimmingBoundary

Gets the entities used to define the trimming boundaries.

## Signature

```csharp
System.Object GetTrimmingBoundary(out System.Int32 Type)
```

## Parameters

- `Type` (System.Int32):

  Type of trimming boundary:
  - swSelSOLIDBODIES
  - SwSelFACES

## Return Value

Array of the entities that define the trimming boundaries

## Remarks

Only end-trim corner types (swEndConditionTrim) can have multiple boundaries. Use IWeldmentTrimExtendFeatureData::CornerType to determine the type of corner.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IWeldmentTrimExtendFeatureData.GetTrimmingBoundaryCount`
- `IWeldmentTrimExtendFeatureData.IGetTrimmingBoundary`
- `IWeldmentTrimExtendFeatureData.ISetTrimmingBoundary`
- `IWeldmentTrimExtendFeatureData.SetTrimmingBoundary`
