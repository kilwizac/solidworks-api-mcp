---
type: property
interface: ITableAnnotation
member: StopAutoSplitting
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [dimensions]
readonly: false
---

# ITableAnnotation.StopAutoSplitting

Stops the automatic horizontal splitting of this table.

## Signature

```csharp
System.Boolean StopAutoSplitting {get; set;}
```

## Return Value

True to stop the automatic horizontal splitting of this table, false to not

## Remarks

This property works with ITableAnnotation::HorizontalAutoSplit to control the automatic horizontal splitting of:
- Hole tables
- Bill of Materials tables
- General tables

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## See Also

- `ITableAnnotation.Split`
- `ITableAnnotation.GetSplitInformation`
