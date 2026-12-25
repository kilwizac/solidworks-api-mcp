---
type: event
interface: DAssemblyDocEvents_AddItemNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [assemblies]
---

# DAssemblyDocEvents_AddItemNotifyEventHandler

Notifies the user when a component is added to the FeatureManager design tree.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_AddItemNotifyEventHandler(System.Int32 EntityType, System.String itemName)
```

## Parameters

- `EntityType` (System.Int32): Type of item to add as defined in swNotifyEntityType_e
- `itemName` (System.String): Name of the added item

## Remarks

RenameItemNotify is also fired when IComponent2::MakeVirtual is called.

If developing a C++ application, use swAssemblyAddItemNotify to register for this notification.

No explicit notification is available for reordering components. However, these actions generate this event and the DeleteItemNotify event.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## Examples

- [Add Component and Mate (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Component_and_Mate_Example_VB.htm)
- [Add Component and Mate (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Component_and_Mate_Example_VBNET.htm)
- [Add Component and Mate (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Component_and_Mate_Example_CSharp.htm)
