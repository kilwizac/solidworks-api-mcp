---
type: property
interface: IDesignTable
member: SourceType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP3
categories: [documents]
readonly: false
---

# IDesignTable.SourceType

Gets or sets the type of source file for this design table.

## Signature

```csharp
System.Int32 SourceType {get; set;}
```

## Return Value

Type of source file as defined in swDesignTableSourceTypes_e

## Remarks

You must call:
- IDesignTable::EditFeature before setting this property.
- IDesignTable::UpdateFeature after setting this property.

## Availability

SOLIDWORKS 2004 SP3, Revision Number 12.3

## See Also

- `IDesignTable.FileName`
- `IDesignTable.LinkToFile`
- `IDesignTable.SaveAsExcelFile`
