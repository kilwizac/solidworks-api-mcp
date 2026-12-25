---
type: event
interface: DDrawingDocEvents_ActivateSheetPreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [drawings]
---

# DDrawingDocEvents_ActivateSheetPreNotifyEventHandler

Notifies the user program before activating the drawing sheet.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_ActivateSheetPreNotifyEventHandler(System.String SheetName)
```

## Parameters

- `SheetName` (System.String): Name of the drawing sheet

## Remarks

If developing a C++ application, use swDrawingActivateSheetPreNotify to register for this notification.

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## Examples

- [Fire Notification When Activating a Sheet (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_When_Sheet_is_Activated_Example_VB.htm)
- [Fire Notification When Activating a Sheet (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_When_Sheet_Is_Activated_Example_VBNET.htm)
- [Fire Notification When Activating a Sheet (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_When_Sheet_Is_Activated_Example_CSharp.htm)
