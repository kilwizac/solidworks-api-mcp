---
type: method
interface: ITableAnnotation
member: HorizontalAutoSplit
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [dimensions]
---

# ITableAnnotation.HorizontalAutoSplit

Starts the automatic horizontal splitting of this table using the specified options.

## Signature

```csharp
System.Object HorizontalAutoSplit(System.Int32 MaxNumberOfRows, System.Int32 Apply, System.Int32 PlacementOfNewSplitTables)
```

## Parameters

- `MaxNumberOfRows` (System.Int32): Maximum number of rows in the split portions
- `Apply` (System.Int32): How often to horizontally split the table as defined in swHorizontalAutoSplitApply_e
- `PlacementOfNewSplitTables` (System.Int32): Where to place the horizontally split table as defined in swHorizontalAutoSplitPlacementOfSplitTable_e

## Return Value

Array of split ITableAnnotations

## Remarks

This method horizontally splits:
- Hole tables
- Bill of Materials tables
- General tables

If Apply is set to swHorizontalAutoSplitApply_e.Continuously, in order to stop the automatic splitting of tables, you must set ITableAnnotation::StopAutoSplitting to true.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## See Also

- `ITableAnnotation.Split`
- `ITableAnnotation.GetSplitInformation`
