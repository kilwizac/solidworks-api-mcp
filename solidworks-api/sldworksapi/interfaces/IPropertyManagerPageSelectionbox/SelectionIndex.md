---
type: property
interface: IPropertyManagerPageSelectionbox
member: SelectionIndex
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP4
categories: [selections, ui]
readonly: true
---

# IPropertyManagerPageSelectionbox.SelectionIndex

Gets the index number of the currently selected item in the selection box.

## Signature

```csharp
System.Int32 SelectionIndex(System.Int32 Item) {get;}
```

## Parameters

- `Item` (System.Int32): 0-based index number of the currently selected item (see Remarks)

## Return Value

1-based index number to use with ISelectionMgr APIs (see Remarks)

## Remarks

Use:
- IPropertyManagerPageSelectionbox::ItemCount to get the number of items in the selection box.
- the return value Index with such ISelectionMgr APIs as ISelectionMgr::GetSelectedObject6 and ISelectionMgr::GetSelectedObjectType3.

## Availability

SOLIDWORKS 2004 SP4, Revision Number 12.4
