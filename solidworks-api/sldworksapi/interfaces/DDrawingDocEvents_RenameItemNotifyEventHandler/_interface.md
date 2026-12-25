---
type: event
interface: DDrawingDocEvents_RenameItemNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [drawings]
---

# DDrawingDocEvents_RenameItemNotifyEventHandler

Notifies the user program when an item is renamed in one of the SOLIDWORKS tree structures (for example, such as the FeatureManager design tree or the ConfigurationManager tree).

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_RenameItemNotifyEventHandler(System.Int32 EntityType, System.String oldName, System.String NewName)
```

## Parameters

- `EntityType` (System.Int32): Type of item renamed as defined in swNotifyEntityType_e
- `oldName` (System.String): Previous item name
- `NewName` (System.String): New item name

## Remarks

This supports the renaming of configurations.

If developing a C++ application, use swDrawingRenameItemNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
