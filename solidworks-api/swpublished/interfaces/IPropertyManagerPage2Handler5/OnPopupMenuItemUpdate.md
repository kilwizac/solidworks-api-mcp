---
type: method
interface: IPropertyManagerPage2Handler5
member: OnPopupMenuItemUpdate
returns: void
docset: swpublished
deprecated: true
since_version: 2008 SP0
categories: [documents]
---

# IPropertyManagerPage2Handler5.OnPopupMenuItemUpdate

Obsoleted. Superseded by IPropertyManagerPage2Handler6::OnPopupMenuItemUpdate.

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

Thus, this method:
- Processes a request for the state of the specified pop-up menu item associated with the PropertyManager page.
- Passes the state back to SOLIDWORKS.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IPropertyManagerPage2Handler5.OnPopupMenuItem`
