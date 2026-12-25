---
type: method
interface: IPropertyManagerPage2Handler9
member: OnComboboxSelectionChanged
returns: void
docset: swpublished
deprecated: false
since_version: 2012 SP0
categories: [documents, selections]
---

# IPropertyManagerPage2Handler9.OnComboboxSelectionChanged

Called when a user changes the selected item in a combo box on this PropertyManager page.

## Signature

```csharp
void OnComboboxSelectionChanged(System.Int32 Id, System.Int32 Item)
```

## Parameters

- `Id` (System.Int32): ID of the combo box
- `Item` (System.Int32): ID of the item

## Remarks

If the user can edit the text in the text box, then use this method with IPropertyManagerPage2Handler9::OnComboxEditChanged to find out what is in the text box of the combo box.

When this method is called, the control may not yet be updated with the current selection, so the IPropertyManagerPageCombobox::CurrentSelection property is not reliable. To get the current text, use the value of Item that is passed into the method as the argument to IPropertyManagerPageCombobox::ItemText.

If the user has edited the text in the text box and then clicks the arrow to show or hide the list box of the combo box, and the text in the text box matches the first character in any of the items in the list, then that item is automatically selected in the list and this method is called, indicating that the selected item has changed.

## Availability

SOLIDWORKS 2012 SP0 and later

## Examples

- [IPropertyManagerPage2Handler9](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.swpublished~SolidWorks.Interop.swpublished.IPropertyManagerPage2Handler9.html)
