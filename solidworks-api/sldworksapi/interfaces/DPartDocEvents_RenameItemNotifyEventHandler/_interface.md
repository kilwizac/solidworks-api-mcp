---
type: event
interface: DPartDocEvents_RenameItemNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [parts]
---

# DPartDocEvents_RenameItemNotifyEventHandler

Fired when an item is renamed in one of the SOLIDWORKS tree structures, such as the FeatureManager design tree or the ConfigurationManager.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_RenameItemNotifyEventHandler(System.Int32 EntityType, System.String oldName, System.String NewName)
```

## Parameters

- `EntityType` (System.Int32): Type of item renamed as defined in swNotifyEntityType_e
- `oldName` (System.String): Previous item name
- `NewName` (System.String): New item name

## Remarks

If developing a C++ application, use swPartRenameItemNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## Examples

- [Fire Notifications When Renaming Part Document Belonging to Assembly (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notifications_When_Renaming_Part_Document_Belonging_to_Assembly_Example_CSharp.htm)
- [Fire Notifications When Renaming Part Document Belonging to Assembly (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notifications_When_Renaming_Part_Document_Belonging_to_Assembly_Example_VBNET.htm)
- [Fire Notifications When Renaming Part Document Belonging to Assembly (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notifications_When_Renaming_Part_Document_Belonging_to_Assembly_Example_VB.htm)
