---
type: method
interface: IPropertyManagerPageListbox
member: GetSelectedItems
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [selections, ui]
---

# IPropertyManagerPageListbox.GetSelectedItems

Gets the items selected in a list box enabled for multiple selections.

## Signature

```csharp
System.Object GetSelectedItems()
```

## Return Value

Array of shorts of the currently selected items in this list box

## Remarks

Each item is a 0-based index into the list of items.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IPropertyManagerPageListbox.IGetSelectedItems`
- `IPropertyManagerPageListbox.GetSelectedItemsCount`
