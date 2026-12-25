---
type: method
interface: IPropertyManagerPageListbox
member: GetSelectedItemsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [selections, ui]
---

# IPropertyManagerPageListbox.GetSelectedItemsCount

Gets the number of items currently selected in a list box enabled for multiple selection.

## Signature

```csharp
System.Int32 GetSelectedItemsCount()
```

## Return Value

Number of items currently selected in this list box

## Remarks

Call this method before calling IPropertyManagerPageListbox::IGetSelectedItems to size the array of selected items.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IPropertyManagerPageListbox.GetSelectedItems`
