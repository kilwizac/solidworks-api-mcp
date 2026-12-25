---
type: method
interface: IWeldmentTrimExtendFeatureData
member: IGetTrimmingBoundary
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
---

# IWeldmentTrimExtendFeatureData.IGetTrimmingBoundary

Gets the entities used to define the trimming boundaries.

## Signature

```csharp
System.Object IGetTrimmingBoundary(System.Int32 Count, out System.Int32 Type)
```

## Parameters

- `Count` (System.Int32): Number of trimming boundaries
- `Type` (System.Int32):

  Type of trimming boundary:
  - swSelSOLIDBODIES
  - SwSelFACES

## Return Value

- in-process, unmanaged C++: Pointer to an array of entities that define the trimming boundaries
- VBA, VB.NET, C#, and C++/CLI: Not supported
- See In-process Methods for details about this type of method.

## Remarks

Only end-trim corner types (swEndConditionTrim) can have multiple boundaries. Use IWeldmentTrimExtendFeatureData::CornerType to determine the type of corner.

Before calling this method, call IWeldmentTrimExtendFeatureData::GetTrimmingBoundaryCount to get Count.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IWeldmentTrimExtendFeatureData.GetTrimmingBoundary`
- `IWeldmentTrimExtendFeatureData.ISetTrimmingBoundary`
- `IWeldmentTrimExtendFeatureData.SetTrimmingBoundary`
