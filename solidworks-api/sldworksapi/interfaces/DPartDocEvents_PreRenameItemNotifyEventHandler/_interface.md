---
type: event
interface: DPartDocEvents_PreRenameItemNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [parts]
---

# DPartDocEvents_PreRenameItemNotifyEventHandler

Fired when a part document referenced by other documents is about to be renamed.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_PreRenameItemNotifyEventHandler(System.Int32 EntityType, System.String oldName, System.String NewName)
```

## Parameters

- `EntityType` (System.Int32): Type of item to rename as defined in swNotifyEntityType_e
- `oldName` (System.String): Current name of the part document
- `NewName` (System.String): New name of the part document

## Remarks

If developing a C++ application, use swPartPreRenameItemNotify to register for this notification.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Fire Notifications When Renaming Part Document Belonging to Assembly (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notifications_When_Renaming_Part_Document_Belonging_to_Assembly_Example_CSharp.htm)
- [Fire Notifications When Renaming Part Document Belonging to Assembly (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notifications_When_Renaming_Part_Document_Belonging_to_Assembly_Example_VBNET.htm)
- [Fire Notifications When Renaming Part Document Belonging to Assembly (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notifications_When_Renaming_Part_Document_Belonging_to_Assembly_Example_VB.htm)
