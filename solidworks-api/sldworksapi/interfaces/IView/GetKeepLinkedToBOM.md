---
type: method
interface: IView
member: GetKeepLinkedToBOM
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP2
categories: [drawings, ui]
---

# IView.GetKeepLinkedToBOM

Gets whether this drawing view is linked to a BOM or weldment cut-list table.

## Signature

```csharp
System.Boolean GetKeepLinkedToBOM()
```

## Return Value

True if this drawing view is linked to a BOM or weldment cut-list table, false if not

## Availability

SOLIDWORKS 2006 SP2, Revision Number 14.2

## See Also

- `IView.GetBomTable`
- `IView.GetKeepLinkedToBOMName`
- `IView.IGetBomTable`
- `IView.IInsertBomTable`
- `IView.InsertBomTable`
- `IView.InsertBomTable2`
- `IView.InsertWeldmentTable`
- `IView.SetKeepLinkedToBOM`
