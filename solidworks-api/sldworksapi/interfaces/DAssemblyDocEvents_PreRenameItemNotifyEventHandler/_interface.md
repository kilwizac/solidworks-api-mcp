---
type: event
interface: DAssemblyDocEvents_PreRenameItemNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [assemblies]
---

# DAssemblyDocEvents_PreRenameItemNotifyEventHandler

Fired when a component document in an assembly is about to be renamed.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_PreRenameItemNotifyEventHandler(System.Int32 EntityType, System.String oldName, System.String NewName)
```

## Parameters

- `EntityType` (System.Int32): Type of item to rename as defined in swNotifyEntityType_e
- `oldName` (System.String): Current name of the component document
- `NewName` (System.String): New name of the component document

## Remarks

This event is also fired when IComponent2::MakeVirtual is called.

If developing a C++ application, use swAssemblyPreRenameItemNotify to register for this notification.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Fire Notifications When Renaming Components (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notifications_When_Renaming_Components_Example_CSharp.htm)
- [Fire Notifications When Renaming Components (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notifications_When_Renaming_Components_Example_VBNET.htm)
- [Fire Notifications When Renaming Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notifications_When_Renaming_Components_Example_VB.htm)
