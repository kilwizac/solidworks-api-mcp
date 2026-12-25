---
type: method
interface: IBomTableAnnotation
member: GetColumnUseTitleAsPartNumber
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions, parts]
---

# IBomTableAnnotation.GetColumnUseTitleAsPartNumber

Gets whether the document title is being used for the specified part-number column.

## Signature

```csharp
System.Boolean GetColumnUseTitleAsPartNumber(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): 0-based number indicating the part-number column

## Return Value

True if document title is being used for the specified part-number column, false if not

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12

## See Also

- `IBomTableAnnotation.SetColumnUseTitleAsPartNumber`
