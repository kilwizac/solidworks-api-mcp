---
type: method
interface: IModelDoc2
member: InsertFamilyTableOpen
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, file-io, ui]
---

# IModelDoc2.InsertFamilyTableOpen

Inserts the specified Microsoft Excel design table.

## Signature

```csharp
System.Boolean InsertFamilyTableOpen(System.String FileName)
```

## Parameters

- `FileName` (System.String): Full path and filename of the Microsoft Excel design table

## Return Value

True if the design table is inserted, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.CloseFamilyTable`
- `IModelDoc2.DeleteDesignTable`
- `IModelDoc2.GetDesignTable`
- `IModelDoc2.IGetDesignTable`
- `IModelDoc2.InsertFamilyTableEdit`
- `IModelDoc2.InsertFamilyTableNew`
- `IModelDocExtension.HasDesignTable`
- `IDesignTable`
