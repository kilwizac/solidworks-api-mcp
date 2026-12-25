---
type: method
interface: IModelDoc2
member: InsertFamilyTableNew
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.InsertFamilyTableNew

Inserts an existing design table from the model into the selected drawing view.

## Signature

```csharp
void InsertFamilyTableNew()
```

## Remarks

Before using this method in a drawing, you must have selected a drawing view and that drawing view must contain a model that has an existing family table. If you have not selected a drawing view before using this method or if the selected drawing view does not contain a family table, then this method takes no action.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.CloseFamilyTable`
- `IModelDoc2.DeleteDesignTable`
- `IModelDoc2.GetDesignTable`
- `IModelDoc2.IGetDesignTable`
- `IModelDoc2.InsertFamilyTableEdit`
- `IModelDoc2.InsertFamilyTableOpen`
- `IModelDocExtension.HasDesignTable`
- `IDesignTable`
