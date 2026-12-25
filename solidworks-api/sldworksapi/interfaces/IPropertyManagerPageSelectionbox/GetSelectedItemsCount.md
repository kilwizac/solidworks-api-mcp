---
type: method
interface: IPropertyManagerPageSelectionbox
member: GetSelectedItemsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [selections, ui]
---

# IPropertyManagerPageSelectionbox.GetSelectedItemsCount

Gets the number of currently selected items in this PropertyManager selection box.

## Signature

```csharp
System.Int32 GetSelectedItemsCount()
```

## Return Value

Number of currently selected items

## Remarks

Before calling:
- this method, call IPropertyManagerPageSelectionbox::Style and set the style to swPropMgrPageSelectionBoxStyle_MultipleItemSelect to enable multiple selections.
- IPropertyManagerPageSelectionbox::IGetSelectedItems, call this method to get the size of the array for that method.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IPropertyManagerPageSelectionbox.GetSelectedItems`
- `IPropertyManagerPageSelectionbox.SetSelectedItem`
