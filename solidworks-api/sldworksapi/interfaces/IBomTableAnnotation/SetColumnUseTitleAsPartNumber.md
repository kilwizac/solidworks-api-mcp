---
type: method
interface: IBomTableAnnotation
member: SetColumnUseTitleAsPartNumber
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions, parts]
---

# IBomTableAnnotation.SetColumnUseTitleAsPartNumber

Sets whether to use the document title for the specified part-number column.

## Signature

```csharp
System.Boolean SetColumnUseTitleAsPartNumber(System.Int32 Index, System.Boolean UseTitle)
```

## Parameters

- `Index` (System.Int32): 0-based index indicating the part-number column
- `UseTitle` (System.Boolean): True to use the document title for the specified part-number column, false to not

## Return Value

True to use the document title for the specified part-number column, false if you specify an invalid column number or the specified column is not the part-number column

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12

## See Also

- `IBomTableAnnotation.GetColumnCustomProperty`
