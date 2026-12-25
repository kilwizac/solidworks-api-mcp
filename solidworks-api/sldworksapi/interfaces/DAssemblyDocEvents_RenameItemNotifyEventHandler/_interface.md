---
type: event
interface: DAssemblyDocEvents_RenameItemNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [assemblies]
---

# DAssemblyDocEvents_RenameItemNotifyEventHandler

Fired when an item is renamed in one of the SOLIDWORKS Design tree structures, such as the FeatureManager design tree or the ConfigurationManager tree.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_RenameItemNotifyEventHandler(System.Int32 EntityType, System.String oldName, System.String NewName)
```

## Parameters

- `EntityType` (System.Int32): Type of item to rename as defined in swNotifyEntityType_e
- `oldName` (System.String): Current item name
- `NewName` (System.String): New item name

## Remarks

This event is also fired when IComponent2::MakeVirtual is called.

If developing a C++ application, use swAssemblyRenameItemNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## Examples

- [Add Component and Mate (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Component_and_Mate_Example_VB.htm)
- [Add Component and Mate (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Component_and_Mate_Example_VBNET.htm)
- [Add Component and Mate (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Component_and_Mate_Example_CSharp.htm)
- [Fire Notifications When Renaming Components (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notifications_When_Renaming_Components_Example_CSharp.htm)
- [Fire Notifications When Renaming Components (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notifications_When_Renaming_Components_Example_VBNET.htm)
- [Fire Notifications When Renaming Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notifications_When_Renaming_Components_Example_VB.htm)
