---
type: method
interface: IPropertyManagerPageListbox
member: SetSelectedItem
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [selections, ui]
---

# IPropertyManagerPageListbox.SetSelectedItem

Sets whether an item is selected or cleared in a list box enabled for multiple selection.

## Signature

```csharp
System.Boolean SetSelectedItem(System.Int16 Item, System.Boolean Selected)
```

## Parameters

- `Item` (System.Int16): Index of the item to select or clear
- `Selected` (System.Boolean): True to select the item, false to not

## Return Value

True if the item was selected or cleared, false if not

## Remarks

The value specified for Item must be a valid index number. If it is not, then this method returns false. Thus, set up your list item index before using this method.

If you use this method to set a selected item in a single-selection style list box and another item in the list box is already selected, then that item is automatically cleared. You can use this method to clear a selection in a single-selection style list box, which results in no current selection in that list box.

## Availability

SOLIDWORKS 2007 SP0 and later

## Examples

- [IPropertyManagerPageListbox](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPropertyManagerPageListbox.html)
