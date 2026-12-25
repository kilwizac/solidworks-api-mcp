---
type: event
interface: DSWPropertySheetEvents_HelpNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
---

# DSWPropertySheetEvents_HelpNotifyEventHandler

Fired when the Help button is clicked on a property sheet.

## Signature

```csharp
public delegate System.Int32 DSWPropertySheetEvents_HelpNotifyEventHandler(System.Int32 PageIndex)
```

## Parameters

- `PageIndex` (System.Int32): Page index of the add-in's Help

## Remarks

Your application should only display Help if you have added a Help page.

For add-ins, if PageIndex is the same as the value returned by ISWPropertySheet::AddActivePage, then the add-in can display its Help.

If developing a C++ application, use swPropertySheetHelpNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
