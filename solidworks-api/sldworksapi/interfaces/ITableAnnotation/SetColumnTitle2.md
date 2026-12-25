---
type: method
interface: ITableAnnotation
member: SetColumnTitle2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [dimensions]
---

# ITableAnnotation.SetColumnTitle2

Sets the title of the specified column.

## Signature

```csharp
System.Boolean SetColumnTitle2(System.Int32 Index, System.String Title, System.Boolean IncludeHidden)
```

## Parameters

- `Index` (System.Int32): Index of the column whose title to set
- `Title` (System.String): Column title
- `IncludeHidden` (System.Boolean): True to set the hidden column title, false to not

## Return Value

True if title is set, false if not

## Remarks

The index for both rows and columns is 0-based.

False is returned if the table does not have a header enabled. The title cannot be set to empty text.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## See Also

- `ITableAnnotation.GetColumnTitle2`
- `ITableAnnotation.SetColumnType2`
