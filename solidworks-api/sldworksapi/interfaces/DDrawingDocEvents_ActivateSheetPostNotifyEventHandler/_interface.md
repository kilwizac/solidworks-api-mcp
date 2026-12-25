---
type: event
interface: DDrawingDocEvents_ActivateSheetPostNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [drawings]
---

# DDrawingDocEvents_ActivateSheetPostNotifyEventHandler

Notifies the user program after activating the drawing sheet.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_ActivateSheetPostNotifyEventHandler(System.String SheetName)
```

## Parameters

- `SheetName` (System.String): Name of the drawing sheet

## Remarks

This event only fires when a drawing sheet is interactively activated in the SOLIDWORKS Design user interface; this event does not fire when a sheet is activated via an API call.

If developing a C++ application, use swDrawingActivateSheetPostNotify to register for this notification.

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## Examples

- [Fire Notification When Activating a Sheet (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_When_Sheet_is_Activated_Example_VB.htm)
