---
type: method
interface: IPropertyManagerPageNumberbox
member: InsertItem
returns: System.Int16
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [ui]
---

# IPropertyManagerPageNumberbox.InsertItem

Inserts an item in the attached drop-down list for this number box.

## Signature

```csharp
System.Int16 InsertItem(System.Int16 Item, System.String Text)
```

## Parameters

- `Item` (System.Int16): Position where to add the item in the 0-based list or -1 to put the item at the end of the list
- `Text` (System.String): Text for item

## Return Value

Position in the 0-based list where the item is added or -1 if the item is not added to the list

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0
