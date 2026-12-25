---
type: method
interface: IFlyoutGroup
member: RemoveCommandItem
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
---

# IFlyoutGroup.RemoveCommandItem

Removes a command item at the specified position.

## Signature

```csharp
System.Boolean RemoveCommandItem(System.Int32 Position)
```

## Parameters

- `Position` (System.Int32): 0-based index of the item to remove from the flyout

## Return Value

True if successful, false if not

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## See Also

- `IFlyoutGroup.RemoveAllCommandItems`
- `IFlyoutGroup.ReplaceCommandItem`
