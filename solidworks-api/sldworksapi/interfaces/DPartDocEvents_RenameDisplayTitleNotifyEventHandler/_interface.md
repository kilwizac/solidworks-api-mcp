---
type: event
interface: DPartDocEvents_RenameDisplayTitleNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2020 SP4
categories: [parts]
---

# DPartDocEvents_RenameDisplayTitleNotifyEventHandler

Fired when the display title is changed for an item in the FeatureManager design tree.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_RenameDisplayTitleNotifyEventHandler(System.String oldName, System.String NewName)
```

## Parameters

- `oldName` (System.String): Previous display title
- `NewName` (System.String): New display title

## Remarks

Change the display title by using IModelDocExtension::DisplayTitle.

If developing a C++ application, use swPartRenamedDisplayTitleNotify to register for this notification.

## Availability

SOLIDWORKS 2020 SP4, Revision Number 28.4
