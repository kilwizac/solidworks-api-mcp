---
type: method
interface: IPropertyManagerPageListbox
member: DeleteItem
returns: System.Int16
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [ui]
---

# IPropertyManagerPageListbox.DeleteItem

Removes the specified item from the attached drop-down list for this list box.

## Signature

```csharp
System.Int16 DeleteItem(System.Int16 Item)
```

## Parameters

- `Item` (System.Int16): Index number of the item to delete from the 0-based list of items

## Return Value

Number of items remaining in the list or -1 if the item is not deleted

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0
