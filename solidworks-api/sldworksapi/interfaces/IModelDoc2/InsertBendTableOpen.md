---
type: method
interface: IModelDoc2
member: InsertBendTableOpen
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, file-io, ui]
---

# IModelDoc2.InsertBendTableOpen

Inserts an existing bend table from a file into this model document.

## Signature

```csharp
System.Boolean InsertBendTableOpen(System.String FileName)
```

## Parameters

- `FileName` (System.String): File name of the bend table to insert into this model document

## Return Value

True if the table is successfully inserted, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.InsertBendTableEdit`
- `IModelDoc2.InsertBendTableNew`
- `IModelDoc2.DeleteBendTable`
