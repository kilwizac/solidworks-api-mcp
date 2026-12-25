---
type: method
interface: IAdvancedSelectionCriteria
member: DeleteItem
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [assemblies, selections]
---

# IAdvancedSelectionCriteria.DeleteItem

Deletes a criteria from the advanced component selection list.

## Signature

```csharp
System.Boolean DeleteItem(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index number of the criteria to delete

## Return Value

True if criteria is deleted, false if not

## Remarks

Call IAdvancedSelectionCriteria::GetItemCount to get a valid value for Index before calling this method.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14
