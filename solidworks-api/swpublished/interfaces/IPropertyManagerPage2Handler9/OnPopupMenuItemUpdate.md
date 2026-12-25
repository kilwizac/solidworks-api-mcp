---
type: method
interface: IPropertyManagerPage2Handler9
member: OnPopupMenuItemUpdate
returns: void
docset: swpublished
deprecated: false
since_version: 2012 SP0
categories: [documents]
---

# IPropertyManagerPage2Handler9.OnPopupMenuItemUpdate

When Windows attempts to select or deselect and enable or disable the pop-up menu item, SOLIDWORKS calls this method to get the state of the menu item from the add-in.

## Signature

```csharp
void OnPopupMenuItemUpdate(System.Int32 Id, ref System.Int32 retval)
```

## Parameters

- `Id` (System.Int32): Unique user-defined ID for a pop-up menu item (see IPropertyManagerPage2::AddMenuPopupItem)
- `retval` (System.Int32):

  State of the specified unique user-defined pop-up menu item:
  - 0 - Not selected (i.e., not checked) and disabled (i.e., grayed out)
  - 1 - Not selected and enabled
  - 2 - Selected (i.e., checked) and disabled
  - 3 - Selected and enabled

## Remarks

This method:
- processes a request for the state of the specified pop-up menu item associated with the PropertyManager page.
- passes the state back to SOLIDWORKS.

## Availability

SOLIDWORKS 2012 SP0 and later

## Examples

- [IPropertyManagerPage2Handler9](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.swpublished~SolidWorks.Interop.swpublished.IPropertyManagerPage2Handler9.html)

## See Also

- `IPropertyManagerPage2Handler9.OnPopupMenuItem`
