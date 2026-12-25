---
type: interface
interface: IPropertyManagerPageListbox
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [ui]
---

# IPropertyManagerPageListbox

Allows you to access a PropertyManager page list box control.

## Remarks

Implement the event handler IPropertyManagerPage2Handler8::OnListboxRMBUp to position and display a menu when the right mouse button is released.

By default, only one list item can be selected at a time. When another list item is selected, that item becomes the active item, and the previously selected item is cleared. To enable multi-selection, use swPropMgrPageListBoxStyle_MultipleItemSelect with IProperytManagerPageListbox:Style.

These methods support multi-selection:
- IPropertyManagerPageListbox::GetSelectedItems or IPropertyManagerPageListbox::IGetSelectedItems
- IPropertyManagerPageListbox::GetSelectedItemsCount
- IPropertyManagerPageListbox::SetSelectedItem

See Using PropertyManagerPage2 and the Related Objects for more information.

## Examples

- [IPropertyManagerPage2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPropertyManagerPage2.html)

## Accessors

- `IPropertyManagerPage2.AddControl`
- `IPropertyManagerPage2.IAddControl`
