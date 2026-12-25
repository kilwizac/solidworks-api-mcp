---
type: method
interface: IModelDoc2
member: IGetDesignTable
returns: DesignTable
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.IGetDesignTable

Gets the design table associated with this part or assembly document.

## Signature

```csharp
DesignTable IGetDesignTable()
```

## Return Value

Design table

## Remarks

If you call this method from a drawing document, NULL is returned.

To access design tables from a drawing document you must get the IModelDoc2 object associated with a particular drawing view and then call this method from that IModelDoc2 object. To determine if a drawing view has a design table associated with it, useIView::HasDesignTable.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.CloseFamilyTable`
- `IModelDoc2.DeleteDesignTable`
- `IModelDoc2.GetDesignTable`
- `IModelDoc2.InsertFamilyTableEdit`
- `IModelDoc2.InsertFamilyTableNew`
- `IModelDoc2.InsertFamilyTableOpen`
- `IModelDocExtension.HasDesignTable`
- `IDesignTable`
